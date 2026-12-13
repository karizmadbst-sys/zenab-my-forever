import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { STORY_IMAGES } from '../data/storyData';
import { romanticAudio } from '../audio/romanticAudio';
import { AmbientCanvas } from './AmbientCanvas';
import { AnimeImage } from './AnimeImage';

export function SceneBirthday() {
  const [lightsOn, setLightsOn] = useState(false);
  const [wishMade, setWishMade] = useState(false);
  const [wishTrigger, setWishTrigger] = useState(0);

  useEffect(() => {
    const id = window.setTimeout(() => setLightsOn(true), 450);
    return () => window.clearTimeout(id);
  }, []);

  const handleMakeWish = () => {
    setWishMade(true);
    setWishTrigger((n) => n + 1);
    romanticAudio.playBirthdayCelebration();
  };

  return (
    <div className="relative w-full flex flex-col">
      {/* مشهد الاحتفال الخيالي بالكعكة الملكية والشموع والألعاب النارية */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[520px] rounded-sm overflow-hidden border border-[#dfbe7f]/50 shadow-2xl bg-[#160b1d]">
        <AnimeImage
          src={STORY_IMAGES.birthday}
          alt="احتفال عيد ميلاد ملكي في حديقة القصر مع كعكة تحمل اسم زينب وشموع مضيئة وألعاب نارية ذهبية ووردية والأمير والأميرة زينب"
          className={`absolute inset-0 w-full h-full transition-all duration-[1800ms] ${
            lightsOn ? 'brightness-105 saturate-105' : 'brightness-50 saturate-75'
          }`}
          imgClassName="animate-ken-burns-in"
          fallbackTitle="عيد ميلاد سعيد يا زينب"
        />

        {/* إضاءة الفوانيس السحرية */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-[1600ms] ${
            lightsOn ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="absolute left-[14%] top-[24%] w-24 h-24 rounded-full anim-lantern"
            style={{ background: 'radial-gradient(circle, rgba(255,222,140,0.56) 0%, transparent 70%)' }}
          />
          <div
            className="absolute right-[13%] top-[26%] w-24 h-24 rounded-full anim-lantern"
            style={{
              background: 'radial-gradient(circle, rgba(255,222,140,0.56) 0%, transparent 70%)',
              animationDelay: '0.8s',
            }}
          />
        </div>

        {/* اسم «زينب» منقوشاً بالذهب فوق طبقة الكعكة الملكية */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[43.2%] top-[73.2%] -translate-x-1/2 -translate-y-1/2 z-10 px-2.5 py-0.5 rounded-xs bg-[#fdf3e7]/88 border border-[#d6b16a]/70 shadow-sm"
        >
          <span className="font-arabic text-base sm:text-lg font-bold text-[#7c1f38] leading-none">
            زينب
          </span>
        </div>

        {/* لهب الشموع المضيئة فوق الكعكة */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[41%] top-[49%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-4 z-10"
        >
          {[0, 1, 2].map((i) =>
            wishMade ? (
              <span
                key={i}
                className="block w-3 h-3 rounded-full bg-[#fff3d6]/65 blur-[2px] anim-smoke"
                style={{ animationDelay: `${i * 0.12}s` }}
              />
            ) : (
              <span
                key={i}
                className="block w-2.5 h-5 rounded-full bg-gradient-to-t from-[#f2a648] via-[#ffe691] to-[#fffdf2] shadow-[0_0_16px_rgba(255,220,120,0.9)] anim-candle"
                style={{ animationDelay: `${i * 0.18}s` }}
              />
            )
          )}
        </div>

        <AmbientCanvas
          mode="celebration"
          wishTrigger={wishTrigger}
          className="absolute inset-0 w-full h-full z-10"
        />

        {wishMade && (
          <div
            key={wishTrigger}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
          >
            <div className="w-48 h-48 rounded-full border-2 border-[#f6d99a]/80 anim-burst" />
          </div>
        )}
      </div>

      {/* رسالة الاحتفال وزر الأمنية أسفل المشهد بوضوح كامل */}
      <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="text-center md:text-right max-w-2xl">
          <h2 className="font-arabic text-3xl sm:text-5xl font-bold text-[#fff9f0] mb-2">
            عيد ميلاد سعيد يا زينب <span className="text-[#ee83a1]">&#10084;&#65039;</span>
          </h2>
          <p className="font-arabic text-xl sm:text-2xl text-[#f4dfe6] leading-relaxed">
            «اليوم تتزين السماء من أجلكِ يا أميرتي؛ كل عامٍ وأنتِ بهجة الدنيا ونورها.»
          </p>
          {wishMade && (
            <p className="font-arabic text-2xl sm:text-3xl text-[#f7dda4] mt-3 leading-relaxed">
              «لتكن كل أحلامك جميلة كقلبك يا زينب ❤️»
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={handleMakeWish}
          className="self-center md:self-auto inline-flex items-center gap-2.5 px-7 py-4 rounded-sm bg-gradient-to-r from-[#8f213d] via-[#b02d50] to-[#8f213d] border border-[#f0d8a8]/80 text-[#fff8f0] text-base font-medium shadow-[0_12px_34px_-8px_rgba(223,190,127,0.5)] hover:shadow-[0_16px_42px_-6px_rgba(240,216,168,0.68)] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f0d8a8]"
        >
          <Sparkles className="w-5 h-5 text-[#f7dda4]" />
          <span>أضيئي أمنيتك</span>
        </button>
      </div>
    </div>
  );
}
