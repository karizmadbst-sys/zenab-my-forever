import { useEffect, useState } from 'react';
import { STORY_IMAGES } from '../data/storyData';
import { AmbientCanvas } from './AmbientCanvas';
import { AnimeImage } from './AnimeImage';

export function SceneCastle() {
  const [walkProgress, setWalkProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const duration = 9000;
    const loop = (now: number) => {
      const elapsed = (now - start) % duration;
      setWalkProgress(elapsed / duration);
      raf = window.requestAnimationFrame(loop);
    };
    raf = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const princeX = 12 + Math.sin(walkProgress * Math.PI * 2 - Math.PI / 2) * 0.5 * 14 + 7;

  return (
    <div className="relative w-full flex flex-col">
      {/* إطار الرسم المتحرك دون تداخل نصوص */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[540px] rounded-sm overflow-hidden border border-[#dfbe7f]/35 shadow-2xl">
        <AnimeImage
          src={STORY_IMAGES.castle}
          alt="قصر مسحور تحيط به حديقة واسعة من الورود الحمراء والوردية ونافورة وفوانيس مضيئة بينما ينظر الأمير نحو القصر"
          className="absolute inset-0 w-full h-full"
          imgClassName="animate-ken-burns-in"
          fallbackTitle="القصر المسحور"
        />

        {/* سحب متحركة */}
        <svg
          className="pointer-events-none absolute inset-x-0 top-0 w-full h-[38%] opacity-35 anim-cloud"
          viewBox="0 0 1200 220"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,120 Q120,60 250,95 T520,80 T800,105 T1050,70 T1200,100 L1200,0 L0,0 Z"
            fill="url(#cloudTint)"
          />
          <defs>
            <linearGradient id="cloudTint" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e5d0f2" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#f5c6d4" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* توهج الفوانيس */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[10%] top-[49%] w-16 h-16 rounded-full anim-lantern"
          style={{
            background: 'radial-gradient(circle, rgba(255,222,135,0.65) 0%, transparent 70%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[45%] top-[53%] w-14 h-14 rounded-full anim-lantern"
          style={{
            background: 'radial-gradient(circle, rgba(255,222,135,0.58) 0%, transparent 70%)',
            animationDelay: '1.1s',
          }}
        />

        {/* لمعان مياه النافورة المتحركة */}
        <svg
          className="pointer-events-none absolute right-[17%] bottom-[22%] w-[18%] h-[22%] anim-fountain"
          viewBox="0 0 140 120"
          aria-hidden="true"
        >
          <path
            d="M70,12 C58,28 50,52 46,72 M70,12 C82,28 90,52 94,72 M70,12 L70,76"
            stroke="#fff7ea"
            strokeWidth="2.1"
            strokeLinecap="round"
            fill="none"
            opacity="0.72"
          />
          <ellipse cx="70" cy="84" rx="44" ry="8" fill="#ffeec9" opacity="0.22" />
        </svg>

        {/* حركة الأمير في ممر الحديقة */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[6%] z-10 opacity-90 transition-transform duration-150 hidden md:block"
          style={{ left: `${princeX}%` }}
        >
          <svg width="46" height="82" viewBox="0 0 46 82" className="drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]">
            <g className="anim-walk-bob">
              <path
                d="M17,40 L11,64 L22,60 L29,64 L28,40 Z"
                fill="#1d1322"
                stroke="#dfbe7f"
                strokeWidth="0.9"
              />
              <g className="anim-walk-leg-b" style={{ transformOrigin: '21px 49px' }}>
                <rect x="19" y="49" width="5" height="23" rx="2" fill="#140c18" />
                <ellipse cx="22" cy="73" rx="4.5" ry="2.5" fill="#140c18" />
              </g>
              <g className="anim-walk-leg-a" style={{ transformOrigin: '25px 49px' }}>
                <rect x="22.5" y="49" width="5" height="23" rx="2" fill="#221728" />
                <ellipse cx="26" cy="73" rx="4.8" ry="2.6" fill="#221728" />
              </g>
              <path
                d="M17,26 L29,26 L30,48 L16,48 Z"
                fill="#1e1324"
                stroke="#dfbe7f"
                strokeWidth="1"
              />
              <path d="M22,26 L25,26 L24,33 L21,33 Z" fill="#fbf4ea" />
              <g className="anim-walk-arm-a" style={{ transformOrigin: '27px 29px' }}>
                <rect x="25" y="29" width="4.5" height="17" rx="2" fill="#1a1120" stroke="#dfbe7f" strokeWidth="0.5" />
                <circle cx="27.2" cy="47" r="2.2" fill="#f3d2be" />
              </g>
              <circle cx="23.5" cy="18" r="7" fill="#f4d7c4" />
              <path
                d="M16.2,17 C16.5,9.5 29.5,8.5 31,17 C29.5,14 26,13.5 24,14.5 C21.5,13 18.5,14.5 16.2,17 Z"
                fill="#130f1a"
              />
            </g>
          </svg>
        </div>

        {/* أغصان ورد تتمايل مع الريح */}
        <svg
          className="pointer-events-none absolute -top-2 -right-3 w-28 sm:w-36 h-28 sm:h-36 opacity-80 anim-sway"
          viewBox="0 0 140 140"
          aria-hidden="true"
        >
          <path
            d="M140,8 C108,24 88,42 74,78 C64,102 48,116 28,128"
            fill="none"
            stroke="#3a1c28"
            strokeWidth="2.5"
          />
          <circle cx="106" cy="28" r="10" fill="#8f213d" />
          <circle cx="105" cy="27" r="5" fill="#d96b88" />
          <circle cx="80" cy="64" r="8" fill="#c94b6b" />
          <circle cx="79" cy="63" r="4" fill="#f2a9bc" />
          <circle cx="52" cy="108" r="6" fill="#9e2a47" />
        </svg>

        <AmbientCanvas mode="garden" className="absolute inset-0 w-full h-full z-10" />
      </div>

      {/* النص الرومانسي أسفل المشهد لوضوح كامل دون تداخل */}
      <div className="mt-6 text-center max-w-3xl mx-auto px-2">
        <p className="font-arabic text-2xl sm:text-3xl text-[#fff8f0] leading-relaxed">
          «في مكانٍ ما من هذا العالم الساحر، هناك من يجعل كل شيءٍ أجمل...»
        </p>
      </div>
    </div>
  );
}
