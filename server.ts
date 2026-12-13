import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('لم يتم إعداد مفتاح API بعد. يرجى إضافة مفتاح مدفوع في الإعدادات > الأسرار لتفعيل التوليد.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatApiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();
  if (lower.includes('403') || lower.includes('permission_denied')) {
    return {
      status: 403,
      message: 'تم رفض الوصول. يرجى التحقق من مفتاح API في الإعدادات > الأسرار.',
    };
  }
  if (lower.includes('api_key_invalid') || (lower.includes('400') && lower.includes('api key'))) {
    return {
      status: 400,
      message: 'يبدو أن مفتاح API غير صالح. يرجى التحقق منه في الإعدادات > الأسرار.',
    };
  }
  if (lower.includes('429') || lower.includes('resource_exhausted') || lower.includes('quota')) {
    return {
      status: 429,
      message: 'تم تجاوز الحصة المتاحة. يتطلب هذا النموذج مفتاح API مدفوعًا في الإعدادات > الأسرار.',
    };
  }
  if (lower.includes('not_found') || lower.includes('404')) {
    return {
      status: 404,
      message: `النموذج المطلوب غير متاح حاليًا: ${raw}`,
    };
  }
  return {
    status: 500,
    message: raw || 'حدث خطأ غير متوقع أثناء الاتصال بالخادم.',
  };
}

const VALID_IMAGE_SIZES = new Set(['1K', '2K', '4K']);
const VALID_IMAGE_RATIOS = new Set(['1:1', '3:4', '4:3', '9:16', '16:9']);
const VALID_VIDEO_RATIOS = new Set(['16:9', '9:16']);

async function loadLocalAssetAsBase64(urlPath: string): Promise<{ data: string; mimeType: string } | null> {
  if (!urlPath.startsWith('/src/assets/')) return null;
  const safeRelative = path.normalize(urlPath.replace(/^\/+/, ''));
  if (safeRelative.includes('..') || !safeRelative.startsWith('src/assets/')) {
    return null;
  }
  const fullPath = path.resolve(__dirname, safeRelative);
  const allowedRoot = path.resolve(__dirname, 'src/assets');
  if (!fullPath.startsWith(allowedRoot) || !fs.existsSync(fullPath)) {
    return null;
  }
  const ext = path.extname(fullPath).toLowerCase();
  const mimeType =
    ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
  const bytes = await fs.promises.readFile(fullPath);
  return { data: bytes.toString('base64'), mimeType };
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '25mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // High-quality image generation via gemini-nano-banana-3 (supports 1K, 2K, 4K)
  app.post('/api/generate-image', async (req, res) => {
    try {
      const promptRaw = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
      const imageSizeRaw = typeof req.body?.imageSize === 'string' ? req.body.imageSize : '2K';
      const aspectRatioRaw = typeof req.body?.aspectRatio === 'string' ? req.body.aspectRatio : '16:9';

      if (!promptRaw) {
        return res.status(400).json({ error: 'يرجى كتابة وصف المشهد الذي ترغب في إنشائه.' });
      }
      if (promptRaw.length > 1200) {
        return res.status(400).json({ error: 'يجب ألا يتجاوز الوصف ١٢٠٠ حرف.' });
      }

      const imageSize = VALID_IMAGE_SIZES.has(imageSizeRaw) ? imageSizeRaw : '2K';
      const aspectRatio = VALID_IMAGE_RATIOS.has(aspectRatioRaw) ? aspectRatioRaw : '16:9';

      const stylePrompt =
        `Hand-drawn 2D Japanese romance anime film illustration (Kyoto Animation and Makoto Shinkai aesthetic), ` +
        `delicate clean ink linework, luminous painterly cel-shading, burgundy red, rose pink, soft lavender, champagne gold, and midnight purple palette. ` +
        `Subject: ${promptRaw}. No text, no watermark, no 3D CGI render.`;

      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-nano-banana-3',
        contents: {
          parts: [{ text: stylePrompt }],
        },
        config: {
          imageConfig: {
            aspectRatio,
            imageSize,
          },
        },
      });

      let imageUrl: string | null = null;
      let notes = '';

      for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.thought) continue;
        if (part.inlineData?.data && !imageUrl) {
          const mime = part.inlineData.mimeType ?? 'image/png';
          imageUrl = `data:${mime};base64,${part.inlineData.data}`;
        } else if (part.text) {
          notes += part.text;
        }
      }

      if (!imageUrl) {
        return res.status(502).json({
          error: 'لم يتم إرجاع أي صورة. يرجى تعديل الوصف والمحاولة مرة أخرى.',
        });
      }

      return res.json({
        imageUrl,
        imageSize,
        aspectRatio,
        notes: notes.trim() || undefined,
      });
    } catch (err) {
      const formatted = formatApiError(err);
      return res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // Text-to-Video & Image-to-Video via gemini-omni-1.2-flash (Interactions API)
  app.post('/api/generate-video', async (req, res) => {
    try {
      const promptRaw = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
      const aspectRatioRaw = typeof req.body?.aspectRatio === 'string' ? req.body.aspectRatio : '16:9';
      const durationRaw = typeof req.body?.duration === 'string' ? req.body.duration : '6s';
      const imageBase64Raw = typeof req.body?.imageBase64 === 'string' ? req.body.imageBase64 : '';
      const imageMimeRaw = typeof req.body?.imageMimeType === 'string' ? req.body.imageMimeType : 'image/png';
      const assetPathRaw = typeof req.body?.assetPath === 'string' ? req.body.assetPath : '';

      if (!promptRaw) {
        return res.status(400).json({ error: 'يرجى كتابة وصف الحركة أو المشهد لإنشاء الفيديو.' });
      }
      if (promptRaw.length > 1000) {
        return res.status(400).json({ error: 'يجب ألا يتجاوز الوصف ١٠٠٠ حرف.' });
      }

      const aspectRatio = VALID_VIDEO_RATIOS.has(aspectRatioRaw) ? aspectRatioRaw : '16:9';
      const durationSeconds = Number.parseInt(durationRaw, 10);
      const safeDuration =
        Number.isFinite(durationSeconds) && durationSeconds >= 3 && durationSeconds <= 10
          ? `${durationSeconds}s`
          : '6s';

      const ai = getGeminiClient();

      let imagePayload: { data: string; mimeType: string } | null = null;
      if (imageBase64Raw) {
        const cleaned = imageBase64Raw.includes(',')
          ? imageBase64Raw.split(',')[1]
          : imageBase64Raw;
        if (!cleaned || cleaned.length > 20 * 1024 * 1024) {
          return res.status(400).json({ error: 'الصورة المرفوعة غير صالحة أو كبيرة جدًا.' });
        }
        const safeMime = ['image/png', 'image/jpeg', 'image/webp'].includes(imageMimeRaw)
          ? imageMimeRaw
          : 'image/png';
        imagePayload = { data: cleaned, mimeType: safeMime };
      } else if (assetPathRaw) {
        imagePayload = await loadLocalAssetAsBase64(assetPathRaw);
        if (!imagePayload) {
          return res.status(400).json({ error: 'تعذّر تحميل مشهد القصة المختار.' });
        }
      }

      const input = imagePayload
        ? [
            {
              type: 'image' as const,
              mime_type: imagePayload.mimeType,
              data: imagePayload.data,
            },
            {
              type: 'text' as const,
              text: `${promptRaw}. Smooth romantic cinema motion, delicate drifting rose petals, soft golden light.`,
            },
          ]
        : `${promptRaw}. Hand-drawn 2D Japanese romance anime film aesthetic, smooth cinematic motion, warm golden lighting, floating rose petals.`;

      const interaction = await ai.interactions.create(
        {
          model: 'gemini-omni-1.2-flash',
          input,
          background: false,
          store: false,
          stream: false,
          response_format: {
            type: 'video',
            aspect_ratio: aspectRatio as '16:9' | '9:16',
            duration: safeDuration,
            resolution: '720p',
          },
        },
        { timeout: 300000 }
      );

      const videoPart = interaction.output_video;
      if (!videoPart || (!videoPart.data && !videoPart.uri)) {
        return res.status(502).json({
          error: 'لم يتم إرجاع أي فيديو. يرجى تجربة وصف مختلف والمحاولة مرة أخرى.',
        });
      }

      if (videoPart.data) {
        const mime = videoPart.mime_type || 'video/mp4';
        return res.json({
          videoUrl: `data:${mime};base64,${videoPart.data}`,
          aspectRatio,
          duration: safeDuration,
          mimeType: mime,
        });
      }

      return res.json({
        videoUrl: videoPart.uri,
        aspectRatio,
        duration: safeDuration,
        mimeType: videoPart.mime_type || 'video/mp4',
      });
    } catch (err) {
      const formatted = formatApiError(err);
      return res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname);
    const publicDir = fs.existsSync(path.join(distPath, 'index.html'))
      ? distPath
      : path.resolve(__dirname, 'dist');
    app.use(express.static(publicDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(publicDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
