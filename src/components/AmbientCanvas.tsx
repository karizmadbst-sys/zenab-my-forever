import { useEffect, useRef } from 'react';

interface AmbientCanvasProps {
  mode: 'petals' | 'garden' | 'celebration' | 'starry' | 'rose-burst';
  wishTrigger?: number;
  className?: string;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  swayPhase: number;
  color: string;
  alpha: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

interface Butterfly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  scale: number;
  color: string;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

interface SkyHeart {
  x: number;
  y: number;
  vy: number;
  size: number;
  alpha: number;
  sway: number;
}

const PETAL_COLORS = ['#c43658', '#e88ca6', '#f2b8c6', '#9e2a47', '#f7d5dc'];
const FIREWORK_COLORS = ['#f6d48a', '#f29eb6', '#d8c2f3', '#fff2d6', '#e66c8b'];

export function AmbientCanvas({ mode, wishTrigger = 0, className = '' }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);
  const heartsRef = useRef<SkyHeart[]>([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!canvas) return;
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const petalCount = mode === 'rose-burst' ? 48 : mode === 'celebration' ? 34 : 26;
    const petals: Petal[] = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.35) * 0.65,
      vy: 0.45 + Math.random() * 0.9,
      size: 5 + Math.random() * 7,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.03,
      swayPhase: Math.random() * Math.PI * 2,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      alpha: 0.45 + Math.random() * 0.45,
    }));

    const butterflyCount = mode === 'garden' || mode === 'celebration' ? 6 : mode === 'petals' ? 2 : 0;
    const butterflies: Butterfly[] = Array.from({ length: butterflyCount }, () => ({
      x: Math.random() * width,
      y: height * (0.2 + Math.random() * 0.6),
      vx: (Math.random() > 0.5 ? 1 : -1) * (0.4 + Math.random() * 0.55),
      vy: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      scale: 0.7 + Math.random() * 0.55,
      color: Math.random() > 0.45 ? '#f5d996' : '#f2b1c4',
    }));

    const starCount = mode === 'starry' ? 95 : mode === 'celebration' ? 45 : 22;
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * (mode === 'starry' ? height * 0.72 : height * 0.55),
      r: 0.6 + Math.random() * 1.8,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.035,
    }));

    const fireflyCount = mode === 'rose-burst' ? 42 : mode === 'celebration' ? 30 : 20;
    const fireflies = Array.from({ length: fireflyCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: -0.15 - Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      r: 1.4 + Math.random() * 2.2,
    }));

    const launchFirework = (cx?: number, cy?: number) => {
      const originX = cx ?? width * (0.18 + Math.random() * 0.64);
      const originY = cy ?? height * (0.14 + Math.random() * 0.34);
      const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      const count = 34;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.14;
        const speed = 1.2 + Math.random() * 3.1;
        sparksRef.current.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 48 + Math.random() * 34,
          color,
          size: 1.5 + Math.random() * 1.8,
        });
      }
    };

    const spawnHeart = (cx?: number) => {
      heartsRef.current.push({
        x: cx ?? width * (0.12 + Math.random() * 0.76),
        y: height * (0.65 + Math.random() * 0.25),
        vy: -0.55 - Math.random() * 0.55,
        size: 8 + Math.random() * 11,
        alpha: 0.75,
        sway: Math.random() * Math.PI * 2,
      });
    };

    let fwTimer = 0;
    let frameId = 0;
    let t = 0;

    const drawHeart = (x: number, y: number, s: number, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = '#f2a2ba';
      ctx.shadowColor = '#f6d48a';
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.3);
      ctx.bezierCurveTo(-s, -s * 0.4, -s * 0.6, -s * 1.2, 0, -s * 0.55);
      ctx.bezierCurveTo(s * 0.6, -s * 1.2, s, -s * 0.4, 0, s * 0.3);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      t += 0.016;
      ctx.clearRect(0, 0, width, height);

      // Stars
      for (const s of stars) {
        const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(s.phase + t * s.speed * 45));
        ctx.save();
        ctx.globalAlpha = twinkle * (mode === 'starry' ? 0.92 : 0.65);
        ctx.fillStyle = '#fff3de';
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Golden fireflies
      for (const f of fireflies) {
        f.x += f.vx + Math.sin(t + f.phase) * 0.25;
        f.y += f.vy;
        if (f.y < -12) {
          f.y = height + 12;
          f.x = Math.random() * width;
        }
        if (f.x < -12) f.x = width + 12;
        if (f.x > width + 12) f.x = -12;

        const pulse = 0.35 + 0.65 * Math.abs(Math.sin(t * 2 + f.phase));
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 4);
        g.addColorStop(0, `rgba(248, 222, 160, ${pulse})`);
        g.addColorStop(0.5, `rgba(223, 190, 127, ${pulse * 0.35})`);
        g.addColorStop(1, 'rgba(223, 190, 127, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Occasional fireworks & sky hearts in celebration mode
      if (mode === 'celebration') {
        fwTimer += 1;
        if (fwTimer % 105 === 20) {
          launchFirework();
        }
        if (fwTimer % 140 === 60 && heartsRef.current.length < 10) {
          spawnHeart();
        }
      }

      // Update sparks
      const sparks = sparksRef.current;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.038;
        sp.vx *= 0.985;
        sp.life += 1;
        const remain = 1 - sp.life / sp.maxLife;
        if (remain <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = remain;
        ctx.fillStyle = sp.color;
        ctx.shadowColor = sp.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * remain + 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Sky hearts
      const hearts = heartsRef.current;
      for (let i = hearts.length - 1; i >= 0; i--) {
        const h = hearts[i];
        h.y += h.vy;
        h.x += Math.sin(t * 2 + h.sway) * 0.45;
        h.alpha -= 0.0028;
        if (h.alpha <= 0 || h.y < -30) {
          hearts.splice(i, 1);
          continue;
        }
        drawHeart(h.x, h.y, h.size, h.alpha);
      }

      // Falling rose petals
      for (const p of petals) {
        p.swayPhase += 0.022;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.55;
        p.y += p.vy;
        p.rot += p.vRot;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.6, p.size * 0.85, p.size * 0.8, 0, p.size * 0.55);
        ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.8, -p.size * 0.9, -p.size * 0.6, 0, -p.size);
        ctx.fill();
        ctx.restore();
      }

      // Butterflies
      for (const b of butterflies) {
        b.phase += 0.19;
        b.x += b.vx;
        b.y += b.vy + Math.sin(t * 2.2 + b.phase * 0.12) * 0.45;
        if (b.x < -30) b.x = width + 30;
        if (b.x > width + 30) b.x = -30;
        if (b.y < 30) b.vy = Math.abs(b.vy);
        if (b.y > height - 40) b.vy = -Math.abs(b.vy);

        const flap = 0.25 + 0.75 * Math.abs(Math.sin(b.phase));
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.scale(b.scale, b.scale);
        ctx.fillStyle = b.color;
        ctx.globalAlpha = 0.86;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 10;
        // Left wing
        ctx.beginPath();
        ctx.ellipse(-6 * flap, -2, 7 * flap, 5, -0.35, 0, Math.PI * 2);
        ctx.ellipse(-4 * flap, 4, 4.5 * flap, 3.2, -0.5, 0, Math.PI * 2);
        // Right wing
        ctx.ellipse(6 * flap, -2, 7 * flap, 5, 0.35, 0, Math.PI * 2);
        ctx.ellipse(4 * flap, 4, 4.5 * flap, 3.2, 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      frameId = window.requestAnimationFrame(render);
    };

    window.addEventListener('resize', resize);
    frameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(frameId);
    };
  }, [mode]);

  // Burst fireworks + hearts whenever user clicks "Make a Wish"
  useEffect(() => {
    if (!wishTrigger) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;

    for (let b = 0; b < 5; b++) {
      window.setTimeout(() => {
        const cx = width * (0.16 + Math.random() * 0.68);
        const cy = height * (0.15 + Math.random() * 0.32);
        const color = FIREWORK_COLORS[b % FIREWORK_COLORS.length];
        for (let i = 0; i < 42; i++) {
          const angle = (i / 42) * Math.PI * 2 + Math.random() * 0.1;
          const speed = 1.6 + Math.random() * 3.8;
          sparksRef.current.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 0,
            maxLife: 56 + Math.random() * 32,
            color,
            size: 1.8 + Math.random() * 2.2,
          });
        }
        heartsRef.current.push({
          x: cx,
          y: cy + 60,
          vy: -0.75 - Math.random() * 0.6,
          size: 10 + Math.random() * 11,
          alpha: 0.92,
          sway: Math.random() * Math.PI * 2,
        });
      }, b * 240);
    }
  }, [wishTrigger]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
