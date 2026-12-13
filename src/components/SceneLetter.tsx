import { useEffect, useState } from 'react';
import { Heart, RotateCcw } from 'lucide-react';
import { LOVE_LETTER_AR } from '../data/storyData';
import { romanticAudio } from '../audio/romanticAudio';

export function SceneLetter() {
  const fullText = LOVE_LETTER_AR;
  const [charCount, setCharCount] = useState(0);
  const [sealed, setSealed] = useState(false);

  useEffect(() => {
    if (charCount >= fullText.length) return;
    const current = fullText[charCount];
    const delay = current === '\n' ? 190 : current === '.' || current === '،' ? 130 : 28;
    const timer = window.setTimeout(() => {
      setCharCount((c) => Math.min(fullText.length, c + 1));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [charCount, fullText]);

  const isDone = charCount >= fullText.length;

  const handleSeal = () => {
    setSealed(true);
    romanticAudio.playRoseChime();
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* صفحة رسالة كريمية مزخرفة بالورود والذهب */}
      <article
        dir="rtl"
        className="parchment-page relative w-full max-w-3xl rounded-sm px-6 sm:px-12 py-10 sm:py-12 text-[#2a1824] overflow-hidden border border-[#b8914f]/55"
      >
        {/* إطار ذهبي داخلي رقيق يحاكي الورق القديم الفاخر */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 sm:inset-4 border border-[#b8914f]/40 rounded-xs"
        />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-3 w-16 h-16 text-[#9e2a47]/55"
          viewBox="0 0 64 64"
          fill="none"
        >
          <path d="M4 60V4h56M12 44V12h32" stroke="#b8914f" strokeWidth="1" opacity="0.65" />
          <circle cx="14" cy="14" r="7" fill="currentColor" opacity="0.85" />
          <circle cx="13" cy="13" r="3.5" fill="#f5c6d4" opacity="0.8" />
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute top-3 right-3 w-16 h-16 text-[#9e2a47]/55 -scale-x-100"
          viewBox="0 0 64 64"
          fill="none"
        >
          <path d="M4 60V4h56M12 44V12h32" stroke="#b8914f" strokeWidth="1" opacity="0.65" />
          <circle cx="14" cy="14" r="7" fill="currentColor" opacity="0.85" />
          <circle cx="13" cy="13" r="3.5" fill="#f5c6d4" opacity="0.8" />
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 w-16 h-16 text-[#9e2a47]/55 -scale-y-100"
          viewBox="0 0 64 64"
          fill="none"
        >
          <path d="M4 60V4h56M12 44V12h32" stroke="#b8914f" strokeWidth="1" opacity="0.65" />
          <circle cx="14" cy="14" r="6" fill="currentColor" opacity="0.7" />
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 w-16 h-16 text-[#9e2a47]/55 scale-[-1]"
          viewBox="0 0 64 64"
          fill="none"
        >
          <path d="M4 60V4h56M12 44V12h32" stroke="#b8914f" strokeWidth="1" opacity="0.65" />
          <circle cx="14" cy="14" r="6" fill="currentColor" opacity="0.7" />
        </svg>

        <p className="relative z-10 text-center text-sm text-[#7a4b5a] mb-3">
          الفصل الرابع · رسالة مكتوبة بالحب والامتنان إلى زينب
        </p>

        <h2 className="relative z-10 font-arabic text-3xl sm:text-5xl font-bold text-[#5a1628] text-center mb-3">
          إلى أميرتي الغالية زينب
        </h2>

        <div className="gold-divider w-40 mx-auto mb-8" />

        {/* كتابة الرسالة تدريجيًا بخط عربي واضح ورومانسي */}
        <div className="relative z-10 whitespace-pre-wrap leading-[2] min-h-[320px] max-w-[60ch] mx-auto font-arabic text-2xl sm:text-[1.7rem] text-right text-[#2d1a26]">
          {fullText.slice(0, charCount)}
          {!isDone && (
            <span
              aria-hidden="true"
              className="inline-block w-[2px] h-6 bg-[#9e2a47] align-middle mr-1 animate-pulse"
            />
          )}
        </div>

        {/* أدوات الرسالة والختم الشمعي التفاعلي */}
        <div className="relative z-10 mt-10 pt-6 border-t border-[#b8914f]/30 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            {!isDone && (
              <button
                type="button"
                onClick={() => setCharCount(fullText.length)}
                className="text-sm font-medium text-[#6d1b30] hover:underline underline-offset-4 cursor-pointer"
              >
                إظهار الرسالة كاملة
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setCharCount(0);
                setSealed(false);
              }}
              className="inline-flex items-center gap-1.5 text-sm text-[#6c4c59] hover:text-[#2a1824] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>إعادة الكتابة</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleSeal}
            className={`group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all duration-300 cursor-pointer ${
              sealed
                ? 'bg-[#6d1b30] border-[#dfbe7f] text-[#fff6ec] shadow-[0_8px_24px_-6px_rgba(109,27,48,0.65)] scale-105'
                : 'bg-[#8c2341]/10 border-[#8c2341]/45 text-[#6d1b30] hover:bg-[#8c2341]/20'
            }`}
          >
            <Heart className={`w-4 h-4 ${sealed ? 'fill-[#f6d48a] text-[#f6d48a]' : ''}`} />
            <span className="text-sm font-medium">
              {sealed ? 'مختومة بالحب ❤️' : 'اختميها بالحب'}
            </span>
          </button>
        </div>
      </article>
    </div>
  );
}
