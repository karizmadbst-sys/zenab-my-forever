import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { STORY_IMAGES } from '../data/storyData';
import { AmbientCanvas } from './AmbientCanvas';
import { AnimeImage } from './AnimeImage';

interface StorybookCoverProps {
  onOpenStory: () => void;
}

const OPENING_STARS = [
  { sx: '-170px', sy: '-160px', delay: '0.02s', size: 22 },
  { sx: '165px', sy: '-175px', delay: '0.06s', size: 26 },
  { sx: '-230px', sy: '-30px', delay: '0.1s', size: 18 },
  { sx: '240px', sy: '-40px', delay: '0.12s', size: 20 },
  { sx: '-140px', sy: '140px', delay: '0.14s', size: 19 },
  { sx: '150px', sy: '130px', delay: '0.08s', size: 24 },
  { sx: '0px', sy: '-220px', delay: '0.04s', size: 28 },
  { sx: '-75px', sy: '-190px', delay: '0.16s', size: 16 },
  { sx: '88px', sy: '-195px', delay: '0.11s', size: 17 },
];

const OPENING_BUTTERFLIES = [
  { bx: '-210px', by: '-190px', delay: '0.05s', color: '#f8dca0' },
  { bx: '220px', by: '-185px', delay: '0.09s', color: '#f5b5c8' },
  { bx: '-260px', by: '20px', delay: '0.15s', color: '#f5b5c8' },
  { bx: '255px', by: '15px', delay: '0.13s', color: '#f8dca0' },
  { bx: '-95px', by: '-255px', delay: '0.18s', color: '#e3cbf5' },
  { bx: '105px', by: '-245px', delay: '0.14s', color: '#f8dca0' },
];

export function StorybookCover({ onOpenStory }: StorybookCoverProps) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      onOpenStory();
    }, 1150);
  };

  return (
    <section
      dir="rtl"
      className="relative min-h-[calc(100vh-76px)] w-full flex flex-col items-center justify-center px-4 sm:px-8 py-10 overflow-hidden"
    >
      <AmbientCanvas mode="petals" className="absolute inset-0 w-full h-full z-0" />

      {/* ضوء ذهبي ناعم يسطع عند فتح الغلاف */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-30 transition-opacity duration-1000 ${
          opening ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255, 240, 206, 0.94) 0%, rgba(232, 189, 127, 0.56) 36%, rgba(24, 14, 28, 0.85) 100%)',
        }}
      />

      {/* نجوم ذهبية متلألئة وفراشات مضيئة تتطاير عند فتح الكتاب */}
      {opening && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center"
        >
          {OPENING_STARS.map((st, idx) => (
            <svg
              key={idx}
              width={st.size}
              height={st.size}
              viewBox="0 0 24 24"
              className="absolute text-[#f7dca0] drop-shadow-[0_0_10px_rgba(247,220,160,0.9)] anim-open-star"
              style={
                {
                  '--sx': st.sx,
                  '--sy': st.sy,
                  animationDelay: st.delay,
                } as React.CSSProperties
              }
            >
              <path
                d="M12 1l2.8 7.5L22 12l-7.2 3.5L12 23l-2.8-7.5L2 12l7.2-3.5L12 1z"
                fill="currentColor"
              />
            </svg>
          ))}
          {OPENING_BUTTERFLIES.map((bf, idx) => (
            <svg
              key={`bf-${idx}`}
              width="34"
              height="24"
              viewBox="0 0 34 24"
              className="absolute drop-shadow-[0_0_10px_rgba(255,220,165,0.85)] anim-open-butterfly"
              style={
                {
                  '--bx': bf.bx,
                  '--by': bf.by,
                  animationDelay: bf.delay,
                } as React.CSSProperties
              }
            >
              <g className="anim-wing-l">
                <ellipse cx="11" cy="9" rx="9" ry="6" transform="rotate(-18 11 9)" fill={bf.color} opacity="0.92" />
                <ellipse cx="13" cy="17" rx="5" ry="3.6" transform="rotate(-28 13 17)" fill={bf.color} opacity="0.78" />
              </g>
              <g className="anim-wing-r">
                <ellipse cx="23" cy="9" rx="9" ry="6" transform="rotate(18 23 9)" fill={bf.color} opacity="0.92" />
                <ellipse cx="21" cy="17" rx="5" ry="3.6" transform="rotate(28 21 17)" fill={bf.color} opacity="0.78" />
              </g>
            </svg>
          ))}
        </div>
      )}

      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* الغلاف الملكي الذهبي المنقوش */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="book-perspective relative w-full max-w-[390px] aspect-[3/4]">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-2xl blur-2xl opacity-70"
              style={{
                background:
                  'radial-gradient(circle, rgba(223, 190, 127, 0.42) 0%, rgba(158, 42, 71, 0.28) 55%, transparent 78%)',
              }}
            />

            {/* الصفحة الداخلية التي تنكشف عند الفتح */}
            <div className="absolute inset-0 rounded-l-xl rounded-r-sm parchment-page flex flex-col items-center justify-center p-8 text-center text-[#2a1824]">
              <p className="font-arabic text-2xl text-[#6d1b30] mb-3">الفصل الأول</p>
              <div className="gold-divider w-24 mb-5" />
              <h3 className="text-4xl font-bold text-[#2a1824] mb-3">القصر المسحور</h3>
              <p className="text-base text-[#573d4c] max-w-xs leading-relaxed">
                تنهمر النجوم الذهبية فوق حدائق الورود، وتبدأ حكايتنا...
              </p>
            </div>

            {/* غلاف الكتاب ثلاثي الأبعاد */}
            <div
              className={`book-cover-panel relative w-full h-full rounded-l-xl rounded-r-sm overflow-hidden shadow-[0_32px_70px_-18px_rgba(0,0,0,0.85)] border-2 border-[#dfbe7f]/75 cursor-pointer ${
                opening ? 'is-open' : ''
              }`}
              onClick={handleOpen}
              role="button"
              tabIndex={0}
              aria-label="افتحي كتاب إلى أميرتي زينب"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpen();
                }
              }}
            >
              {/* كعب الكتاب على اليمين */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 right-0 w-7 z-20"
                style={{
                  background:
                    'linear-gradient(270deg, rgba(26,10,20,0.88) 0%, rgba(76,20,38,0.52) 45%, rgba(223,190,127,0.4) 68%, transparent 100%)',
                }}
              />

              <AnimeImage
                src={STORY_IMAGES.cover}
                alt="قصر خيالي مسحور محاط بالورود الحمراء وزخارف ذهبية ملكية تحت ضوء القمر"
                className="w-full h-full"
                imgClassName="animate-ken-burns-in"
                fallbackTitle="إلى أميرتي زينب"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 z-10"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(24,14,28,0.34) 0%, rgba(24,14,28,0.1) 44%, rgba(24,14,28,0.86) 100%)',
                }}
              />

              {/* نقوش ذهبية مزدوجة على الغلاف الملكي */}
              <div
                aria-hidden="true"
                className="absolute inset-3.5 z-20 border border-[#dfbe7f]/75 rounded-sm pointer-events-none"
              >
                <div className="absolute inset-1.5 border border-[#dfbe7f]/40 rounded-xs" />
                <svg className="absolute -top-1 -left-1 w-7 h-7 text-[#f0d8a8]" viewBox="0 0 28 28" fill="none">
                  <path d="M1 27V1h26M5 20V5h15" stroke="currentColor" strokeWidth="1.3" />
                  <circle cx="5" cy="5" r="2" fill="currentColor" />
                </svg>
                <svg className="absolute -top-1 -right-1 w-7 h-7 text-[#f0d8a8] rotate-90" viewBox="0 0 28 28" fill="none">
                  <path d="M1 27V1h26M5 20V5h15" stroke="currentColor" strokeWidth="1.3" />
                  <circle cx="5" cy="5" r="2" fill="currentColor" />
                </svg>
                <svg className="absolute -bottom-1 -left-1 w-7 h-7 text-[#f0d8a8] -rotate-90" viewBox="0 0 28 28" fill="none">
                  <path d="M1 27V1h26M5 20V5h15" stroke="currentColor" strokeWidth="1.3" />
                  <circle cx="5" cy="5" r="2" fill="currentColor" />
                </svg>
                <svg className="absolute -bottom-1 -right-1 w-7 h-7 text-[#f0d8a8] rotate-180" viewBox="0 0 28 28" fill="none">
                  <path d="M1 27V1h26M5 20V5h15" stroke="currentColor" strokeWidth="1.3" />
                  <circle cx="5" cy="5" r="2" fill="currentColor" />
                </svg>
              </div>

              {/* النقش الذهبي الملكي على الغلاف */}
              <div className="absolute inset-x-0 bottom-9 z-20 px-8 text-center">
                <svg className="w-7 h-7 mx-auto mb-2 text-[#f0d8a8]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M3 18L5 7l7 5 7-5 2 11H3z" stroke="currentColor" strokeWidth="1.4" fill="rgba(223,190,127,0.22)" strokeLinejoin="round" />
                </svg>
                <p className="font-arabic text-xl text-[#f3d49b]">إلى أميرتي</p>
                <h2 className="font-arabic text-5xl font-bold text-[#fff8ee] drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
                  زينب
                </h2>
                <div className="gold-divider w-24 mx-auto my-2" />
                <p className="text-xs text-[#f0d8a8]/90">حكاية حب خالدة</p>
              </div>

              {/* شريط العلامة القرمزي */}
              <div
                aria-hidden="true"
                className="absolute -bottom-1 left-10 w-5 h-16 z-20 bg-gradient-to-b from-[#9e2a47] to-[#6d1b30] shadow-md"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)' }}
              />
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2 bottom-2 -left-2 w-2 rounded-l-sm bg-gradient-to-l from-[#dfbe7f] via-[#f5e3c2] to-[#b8914f] opacity-85"
            />
          </div>
        </div>

        {/* المقدمة الساحرة وزر الفتح */}
        <div className="lg:col-span-6 text-center lg:text-right flex flex-col items-center lg:items-start">
          <p className="text-sm text-[#dfbe7f] mb-4">
            مقدمة · حكاية صُنعت خصيصاً لزينب
          </p>

          <h1 className="font-arabic text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.3] font-bold text-[#fff8f0] mb-6">
            إلى أميرتي زينب <span className="text-[#e87996]">&#10084;&#65039;</span>
          </h1>

          <p className="font-arabic text-2xl sm:text-[1.68rem] text-[#f4dfe6] leading-[1.9] max-w-xl mb-8">
            «في عالمٍ بعيد، بين النجوم والقصور الساحرة، كُتبت حكاية لم تشبه أي حكاية أخرى... حكاية أمير وجد في قلب أميرة تُدعى زينب، أجمل وطن في هذا العالم.»
          </p>

          <div className="gold-divider w-48 lg:w-64 mb-9" />

          <button
            type="button"
            onClick={handleOpen}
            disabled={opening}
            className="group inline-flex items-center gap-3 px-9 py-4 rounded-sm bg-gradient-to-r from-[#8c2341] via-[#a32c4c] to-[#8c2341] text-[#fff8f0] border border-[#f0d8a8]/80 shadow-[0_14px_38px_-10px_rgba(158,42,71,0.75)] hover:shadow-[0_18px_46px_-8px_rgba(223,190,127,0.52)] hover:border-[#fff0c8] transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfbe7f]"
          >
            <BookOpen className="w-5 h-5 text-[#f0d8a8] transition-transform duration-300 group-hover:scale-110" />
            <span className="text-base sm:text-lg font-medium">
              {opening ? 'تتفتح النجوم...' : 'افتحي حكايتنا ❤️'}
            </span>
          </button>

          <p className="text-sm text-[#cbb8c6]/90 mt-5 leading-relaxed">
            تنقّلي بين الصفحات بحرية بزر «التالي ←» مع الموسيقى الرومانسية الهادئة
          </p>
        </div>
      </div>
    </section>
  );
}
