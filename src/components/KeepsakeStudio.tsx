import { useEffect, useRef, useState } from 'react';
import {
  Download,
  Film,
  Image as ImageIcon,
  Loader2,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { STORY_IMAGES, STUDIO_PRESETS, toArabicDigits } from '../data/storyData';
import type {
  ImageAspectRatio,
  ImageResolution,
  KeepsakeItem,
  VideoAspectRatio,
} from '../types';

type StudioTab = 'image' | 'text-video' | 'animate-photo';

const STORAGE_KEY = 'zenab-keepsakes-v1';

const SCENE_CHOICES = [
  { id: 'castle', label: 'القصر المسحور', path: STORY_IMAGES.castle },
  { id: 'rose', label: 'لحظة الوردة', path: STORY_IMAGES.rose },
  { id: 'birthday', label: 'مفاجأة عيد الميلاد', path: STORY_IMAGES.birthday },
  { id: 'forever', label: 'ليلة النجوم', path: STORY_IMAGES.forever },
];

interface KeepsakeStudioProps {
  isOpen: boolean;
  onClose: () => void;
}

export function KeepsakeStudio({ isOpen, onClose }: KeepsakeStudioProps) {
  const [tab, setTab] = useState<StudioTab>('image');

  const [imagePrompt, setImagePrompt] = useState(STUDIO_PRESETS[0].prompt);
  const [imageSize, setImageSize] = useState<ImageResolution>('2K');
  const [imageRatio, setImageRatio] = useState<ImageAspectRatio>('16:9');
  const [imageLoading, setImageLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const [videoPrompt, setVideoPrompt] = useState(
    'تتألق الفوانيس الذهبية بينما تتساقط بتلات الورد برفق حول الأمير والأميرة زينب الممسكين بأيدي بعضهما على شرفة القصر تحت سماء لافندر حالمة.'
  );
  const [videoRatio, setVideoRatio] = useState<VideoAspectRatio>('16:9');
  const [videoDuration, setVideoDuration] = useState('6s');
  const [videoLoading, setVideoLoading] = useState(false);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);

  const [animPrompt, setAnimPrompt] = useState(
    'يتحرك الشعر والفستان الحريري بلطف مع نسيم المساء بينما تتساقط بتلات الورد وتطفو نقاط الضوء الذهبية في أرجاء الحديقة.'
  );
  const [animRatio, setAnimRatio] = useState<VideoAspectRatio>('16:9');
  const [animDuration, setAnimDuration] = useState('6s');
  const [selectedScenePath, setSelectedScenePath] = useState<string>(STORY_IMAGES.rose);
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [uploadedMime, setUploadedMime] = useState<string>('image/png');
  const [animLoading, setAnimLoading] = useState(false);
  const [animatedVideo, setAnimatedVideo] = useState<string | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [gallery, setGallery] = useState<KeepsakeItem[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setGallery(parsed);
      }
    } catch {
      // تجاهل البيانات التالفة
    }
  }, []);

  const persistGallery = (next: KeepsakeItem[]) => {
    setGallery(next);
    try {
      const storable = next
        .filter((item) => item.kind === 'image' || item.url.length < 2_500_000)
        .slice(0, 12);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(storable));
    } catch {
      // حفظ في الذاكرة فقط عند امتلاء مساحة المتصفح
    }
  };

  if (!isOpen) return null;

  const handleUploadFile = (file: File | undefined) => {
    if (!file) return;
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setError('يرجى رفع صورة بصيغة PNG أو JPG أو WebP.');
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      setError('يرجى اختيار صورة أصغر من ١٢ ميجابايت.');
      return;
    }
    setError(null);
    setUploadedMime(file.type);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadedPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateImage = async () => {
    setError(null);
    setImageLoading(true);
    try {
      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: imagePrompt,
          imageSize,
          aspectRatio: imageRatio,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'تعذّر إنشاء الصورة.');
      }
      setGeneratedImage(data.imageUrl);
      const item: KeepsakeItem = {
        id: `img-${Date.now()}`,
        kind: 'image',
        title: imagePrompt.slice(0, 42),
        prompt: imagePrompt,
        url: data.imageUrl,
        aspectRatio: imageRatio,
        meta: `${imageSize} · ${imageRatio}`,
        createdAt: Date.now(),
      };
      persistGallery([item, ...gallery]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'فشل إنشاء الصورة.');
    } finally {
      setImageLoading(false);
    }
  };

  const handleGenerateTextVideo = async () => {
    setError(null);
    setVideoLoading(true);
    try {
      const res = await fetch('/api/generate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: videoPrompt,
          aspectRatio: videoRatio,
          duration: videoDuration,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'تعذّر إنشاء الفيديو.');
      }
      setGeneratedVideo(data.videoUrl);
      const item: KeepsakeItem = {
        id: `vid-${Date.now()}`,
        kind: 'video',
        title: videoPrompt.slice(0, 42),
        prompt: videoPrompt,
        url: data.videoUrl,
        aspectRatio: videoRatio,
        meta: `${videoDuration} · ${videoRatio}`,
        createdAt: Date.now(),
      };
      persistGallery([item, ...gallery]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'فشل إنشاء الفيديو.');
    } finally {
      setVideoLoading(false);
    }
  };

  const handleAnimatePhoto = async () => {
    setError(null);
    setAnimLoading(true);
    try {
      const payload = uploadedPreview
        ? {
            prompt: animPrompt,
            aspectRatio: animRatio,
            duration: animDuration,
            imageBase64: uploadedPreview,
            imageMimeType: uploadedMime,
          }
        : {
            prompt: animPrompt,
            aspectRatio: animRatio,
            duration: animDuration,
            assetPath: selectedScenePath,
          };

      const res = await fetch('/api/generate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'تعذّر تحريك الصورة.');
      }
      setAnimatedVideo(data.videoUrl);
      const item: KeepsakeItem = {
        id: `anim-${Date.now()}`,
        kind: 'video',
        title: animPrompt.slice(0, 42),
        prompt: animPrompt,
        url: data.videoUrl,
        aspectRatio: animRatio,
        meta: `${animDuration} · ${animRatio}`,
        createdAt: Date.now(),
      };
      persistGallery([item, ...gallery]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'فشل تحريك الصورة.');
    } finally {
      setAnimLoading(false);
    }
  };

  const removeGalleryItem = (id: string) => {
    persistGallery(gallery.filter((item) => item.id !== id));
  };

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d0710]/82 backdrop-blur-md p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="ركن ذكريات زينب"
    >
      <div className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-sm bg-[#1f1226] border border-[#dfbe7f]/45 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.85)] overflow-hidden">
        {/* رأس الركن */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[#dfbe7f]/25">
          <div>
            <p className="text-xs text-[#dfbe7f]">فصل إضافي · الذكريات</p>
            <h2 className="font-arabic text-2xl sm:text-3xl font-bold text-[#fff8f0]">
              ركن ذكريات زينب
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق ركن الذكريات"
            className="p-2 rounded-sm text-[#e8d2d9] hover:text-[#fff8f0] hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* التبويبات */}
        <div className="flex items-center gap-1 px-5 sm:px-7 pt-4 border-b border-[#dfbe7f]/15 overflow-x-auto">
          {[
            { id: 'image' as StudioTab, label: 'إنشاء لوحة', icon: ImageIcon },
            { id: 'text-video' as StudioTab, label: 'تحويل النص إلى فيديو', icon: Film },
            { id: 'animate-photo' as StudioTab, label: 'تحريك صورة', icon: Upload },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id);
                setError(null);
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tab === id
                  ? 'border-[#dfbe7f] text-[#fff8f0]'
                  : 'border-transparent text-[#cbb6c5] hover:text-[#fff8f0]'
              }`}
            >
              <Icon className="w-4 h-4 text-[#dfbe7f]" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* المحتوى */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-6">
          {error && (
            <div className="px-4 py-3 rounded-sm bg-[#6d1b30]/45 border border-[#e88ca6]/55 text-sm text-[#ffe9ee]">
              {error}
            </div>
          )}

          {tab === 'image' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <label className="block text-sm text-[#dfbe7f] mb-2">وصف المشهد</label>
                  <textarea
                    value={imagePrompt}
                    onChange={(e) => setImagePrompt(e.target.value)}
                    rows={4}
                    className="w-full rounded-sm bg-[#150b1a] border border-[#dfbe7f]/35 px-3.5 py-2.5 text-sm text-[#fff6ec] placeholder:text-[#a68f9e] focus:outline-none focus:border-[#dfbe7f]"
                    placeholder="صفي مشهد أنمي رومانسي لزينب..."
                  />
                </div>

                <div>
                  <p className="text-xs text-[#cbb6c5] mb-2">أفكار جاهزة</p>
                  <div className="flex flex-wrap gap-1.5">
                    {STUDIO_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setImagePrompt(preset.prompt)}
                        className="px-3 py-1.5 text-xs rounded-sm border border-[#dfbe7f]/30 text-[#ebd8df] hover:bg-[#dfbe7f]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-[#dfbe7f] mb-2">دقة الصورة</p>
                  <div className="grid grid-cols-3 gap-1.5 p-1 rounded-sm bg-[#150b1a] border border-[#dfbe7f]/25">
                    {(['1K', '2K', '4K'] as ImageResolution[]).map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setImageSize(size)}
                        className={`py-2 text-xs font-medium rounded-xs transition-colors cursor-pointer ${
                          imageSize === size
                            ? 'bg-[#8c2341] text-[#fff8f0]'
                            : 'text-[#cdb9c7] hover:text-[#fff8f0]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-[#dfbe7f] mb-2">الأبعاد</p>
                  <div className="grid grid-cols-4 gap-1.5 p-1 rounded-sm bg-[#150b1a] border border-[#dfbe7f]/25">
                    {(['16:9', '3:4', '1:1', '9:16'] as ImageAspectRatio[]).map((ratio) => (
                      <button
                        key={ratio}
                        type="button"
                        onClick={() => setImageRatio(ratio)}
                        className={`py-2 text-xs rounded-xs transition-colors cursor-pointer ${
                          imageRatio === ratio
                            ? 'bg-[#8c2341] text-[#fff8f0]'
                            : 'text-[#cdb9c7] hover:text-[#fff8f0]'
                        }`}
                      >
                        {ratio}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGenerateImage}
                  disabled={imageLoading || !imagePrompt.trim()}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-gradient-to-r from-[#8c2341] to-[#a83152] border border-[#dfbe7f]/70 text-sm font-medium text-[#fff8f0] disabled:opacity-55 hover:brightness-110 transition-all cursor-pointer"
                >
                  {imageLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>جارٍ رسم اللوحة بدقة {imageSize}...</span>
                    </>
                  ) : (
                    <span>إنشاء لوحة بدقة {imageSize}</span>
                  )}
                </button>
              </div>

              <div className="lg:col-span-7 flex flex-col">
                <div className="relative flex-1 min-h-[280px] rounded-sm border border-[#dfbe7f]/30 bg-[#140b19] flex items-center justify-center overflow-hidden">
                  {generatedImage ? (
                    <img
                      src={generatedImage}
                      alt="لوحة أنمي مخصصة لزينب"
                      className="max-h-[420px] w-full object-contain"
                    />
                  ) : (
                    <div className="text-center px-6 py-12">
                      <ImageIcon className="w-9 h-9 text-[#dfbe7f]/45 mx-auto mb-3" strokeWidth={1.3} />
                      <p className="font-arabic text-xl text-[#e7d4dc]">
                        ستظهر لوحة الأنمي الخاصة بزينب هنا.
                      </p>
                    </div>
                  )}
                </div>
                {generatedImage && (
                  <div className="mt-3 flex items-center justify-between text-xs text-[#d6c2cb]">
                    <span>الدقة {imageSize} · الأبعاد {imageRatio}</span>
                    <a
                      href={generatedImage}
                      download={`zenab-keepsake-${imageSize.toLowerCase()}.png`}
                      className="inline-flex items-center gap-1.5 text-[#f0d8a8] hover:underline underline-offset-4"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>تحميل الصورة</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'text-video' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <label className="block text-sm text-[#dfbe7f] mb-2">وصف مشهد الفيديو</label>
                  <textarea
                    value={videoPrompt}
                    onChange={(e) => setVideoPrompt(e.target.value)}
                    rows={4}
                    className="w-full rounded-sm bg-[#150b1a] border border-[#dfbe7f]/35 px-3.5 py-2.5 text-sm text-[#fff6ec] focus:outline-none focus:border-[#dfbe7f]"
                  />
                </div>

                <div>
                  <p className="text-sm text-[#dfbe7f] mb-2">نسبة العرض</p>
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-sm bg-[#150b1a] border border-[#dfbe7f]/25">
                    {([
                      { v: '16:9', l: 'أفقي ١٦:٩' },
                      { v: '9:16', l: 'عمودي ٩:١٦' },
                    ] as const).map((opt) => (
                      <button
                        key={opt.v}
                        type="button"
                        onClick={() => setVideoRatio(opt.v)}
                        className={`py-2 text-xs rounded-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          videoRatio === opt.v
                            ? 'bg-[#8c2341] text-[#fff8f0]'
                            : 'text-[#cdb9c7] hover:text-[#fff8f0]'
                        }`}
                      >
                        {opt.l}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-[#dfbe7f] mb-2">المدة</p>
                  <div className="grid grid-cols-4 gap-1.5 p-1 rounded-sm bg-[#150b1a] border border-[#dfbe7f]/25">
                    {['4s', '6s', '8s', '10s'].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setVideoDuration(d)}
                        className={`py-2 text-xs rounded-xs transition-colors cursor-pointer ${
                          videoDuration === d
                            ? 'bg-[#8c2341] text-[#fff8f0]'
                            : 'text-[#cdb9c7] hover:text-[#fff8f0]'
                        }`}
                      >
                        {toArabicDigits(d.replace('s', ''))} ث
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGenerateTextVideo}
                  disabled={videoLoading || !videoPrompt.trim()}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-gradient-to-r from-[#8c2341] to-[#a83152] border border-[#dfbe7f]/70 text-sm font-medium text-[#fff8f0] disabled:opacity-55 hover:brightness-110 transition-all cursor-pointer"
                >
                  {videoLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>جارٍ إنشاء المقطع...</span>
                    </>
                  ) : (
                    <span>إنشاء فيديو</span>
                  )}
                </button>
                <p className="text-xs text-[#baa6b5]">
                  يستغرق إنشاء الفيديو حوالي ٣٠ إلى ٩٠ ثانية.
                </p>
              </div>

              <div className="lg:col-span-7 flex flex-col">
                <div className="relative flex-1 min-h-[280px] rounded-sm border border-[#dfbe7f]/30 bg-[#140b19] flex items-center justify-center overflow-hidden">
                  {generatedVideo ? (
                    <video
                      src={generatedVideo}
                      controls
                      autoPlay
                      loop
                      className="max-h-[420px] w-full object-contain"
                    />
                  ) : (
                    <div className="text-center px-6 py-12">
                      <Film className="w-9 h-9 text-[#dfbe7f]/45 mx-auto mb-3" strokeWidth={1.3} />
                      <p className="font-arabic text-xl text-[#e7d4dc]">
                        سيعمل مقطع الفيديو المتحرك هنا.
                      </p>
                    </div>
                  )}
                </div>
                {generatedVideo && (
                  <div className="mt-3 flex items-center justify-between text-xs text-[#d6c2cb]">
                    <span>المدة {toArabicDigits(videoDuration.replace('s', ''))} ث · {videoRatio}</span>
                    <a
                      href={generatedVideo}
                      download={`zenab-story-clip-${videoRatio.replace(':', 'x')}.mp4`}
                      className="inline-flex items-center gap-1.5 text-[#f0d8a8] hover:underline underline-offset-4"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>تحميل الفيديو</span>
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}

          {tab === 'animate-photo' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <p className="text-sm text-[#dfbe7f] mb-2">ارفعي صورة أو اختاري مشهدًا من الكتاب</p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={(e) => handleUploadFile(e.target.files?.[0])}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-sm border border-dashed border-[#dfbe7f]/55 bg-[#150b1a] text-sm text-[#f3dfb8] hover:bg-[#2a1732] transition-colors cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    <span>{uploadedPreview ? 'استبدال الصورة المرفوعة' : 'رفع صورة من جهازكِ'}</span>
                  </button>

                  <div className="grid grid-cols-4 gap-1.5 mt-3">
                    {SCENE_CHOICES.map((sc) => {
                      const active = !uploadedPreview && selectedScenePath === sc.path;
                      return (
                        <button
                          key={sc.id}
                          type="button"
                          onClick={() => {
                            setUploadedPreview(null);
                            setSelectedScenePath(sc.path);
                          }}
                          title={sc.label}
                          className={`relative aspect-video rounded-xs overflow-hidden border transition-all cursor-pointer ${
                            active ? 'border-[#dfbe7f] ring-1 ring-[#dfbe7f]' : 'border-white/15 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img src={sc.path} alt={sc.label} className="w-full h-full object-cover" />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-[#dfbe7f] mb-2">وصف الحركة</label>
                  <textarea
                    value={animPrompt}
                    onChange={(e) => setAnimPrompt(e.target.value)}
                    rows={3}
                    className="w-full rounded-sm bg-[#150b1a] border border-[#dfbe7f]/35 px-3.5 py-2.5 text-sm text-[#fff6ec] focus:outline-none focus:border-[#dfbe7f]"
                  />
                </div>

                <div>
                  <p className="text-sm text-[#dfbe7f] mb-2">نسبة العرض</p>
                  <div className="grid grid-cols-2 gap-1.5 p-1 rounded-sm bg-[#150b1a] border border-[#dfbe7f]/25">
                    {([
                      { v: '16:9', l: 'أفقي ١٦:٩' },
                      { v: '9:16', l: 'عمودي ٩:١٦' },
                    ] as const).map((opt) => (
                      <button
                        key={opt.v}
                        type="button"
                        onClick={() => setAnimRatio(opt.v)}
                        className={`py-2 text-xs rounded-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          animRatio === opt.v
                            ? 'bg-[#8c2341] text-[#fff8f0]'
                            : 'text-[#cdb9c7] hover:text-[#fff8f0]'
                        }`}
                      >
                        {opt.l}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-sm text-[#dfbe7f] mb-2">المدة</p>
                  <div className="grid grid-cols-4 gap-1.5 p-1 rounded-sm bg-[#150b1a] border border-[#dfbe7f]/25">
                    {['4s', '6s', '8s', '10s'].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setAnimDuration(d)}
                        className={`py-2 text-xs rounded-xs transition-colors cursor-pointer ${
                          animDuration === d
                            ? 'bg-[#8c2341] text-[#fff8f0]'
                            : 'text-[#cdb9c7] hover:text-[#fff8f0]'
                        }`}
                      >
                        {toArabicDigits(d.replace('s', ''))} ث
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAnimatePhoto}
                  disabled={animLoading || !animPrompt.trim()}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-gradient-to-r from-[#8c2341] to-[#a83152] border border-[#dfbe7f]/70 text-sm font-medium text-[#fff8f0] disabled:opacity-55 hover:brightness-110 transition-all cursor-pointer"
                >
                  {animLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>جارٍ تحريك الصورة...</span>
                    </>
                  ) : (
                    <span>تحويل الصورة إلى فيديو</span>
                  )}
                </button>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="relative flex-1 min-h-[280px] rounded-sm border border-[#dfbe7f]/30 bg-[#140b19] flex items-center justify-center overflow-hidden">
                  {animatedVideo ? (
                    <video
                      src={animatedVideo}
                      controls
                      autoPlay
                      loop
                      className="max-h-[420px] w-full object-contain"
                    />
                  ) : (
                    <img
                      src={uploadedPreview || selectedScenePath}
                      alt="الصورة المختارة للتحريك"
                      className="max-h-[400px] w-full object-contain opacity-90"
                    />
                  )}
                </div>
                {animatedVideo && (
                  <div className="flex items-center justify-between text-xs text-[#d6c2cb]">
                    <span>تم التحريك ({toArabicDigits(animDuration.replace('s', ''))} ث · {animRatio})</span>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setAnimatedVideo(null)}
                        className="text-[#cbb6c5] hover:text-[#fff8f0] cursor-pointer"
                      >
                        عرض الصورة الأصلية
                      </button>
                      <a
                        href={animatedVideo}
                        download={`zenab-animated-${animRatio.replace(':', 'x')}.mp4`}
                        className="inline-flex items-center gap-1.5 text-[#f0d8a8] hover:underline underline-offset-4"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>تحميل الفيديو</span>
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {gallery.length > 0 && (
            <div className="pt-6 border-t border-[#dfbe7f]/20">
              <p className="text-sm text-[#dfbe7f] mb-4">
                الذكريات المحفوظة ({toArabicDigits(gallery.length)})
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {gallery.map((item) => (
                  <div
                    key={item.id}
                    className="group relative rounded-sm overflow-hidden border border-[#dfbe7f]/25 bg-[#140b19]"
                  >
                    {item.kind === 'image' ? (
                      <img src={item.url} alt={item.title} className="w-full aspect-video object-cover" />
                    ) : (
                      <video src={item.url} muted loop playsInline className="w-full aspect-video object-cover" />
                    )}
                    <div className="px-2.5 py-2 flex items-center justify-between gap-2 text-[11px] text-[#e7d4dc]">
                      <span className="truncate">{item.meta}</span>
                      <button
                        type="button"
                        onClick={() => removeGalleryItem(item.id)}
                        aria-label="حذف الذكرى"
                        className="text-[#cbb6c5] hover:text-[#ef84a2] cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
