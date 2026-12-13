import { useEffect, useState } from 'react';
import { STORY_IMAGES } from '../data/storyData';
import { AmbientCanvas } from './AmbientCanvas';
import { AnimeImage } from './AnimeImage';

export function SceneForever() {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const t1 = window.setTimeout(() => setStage(1), 900);
    const t2 = window.setTimeout(() => setStage(2), 1900);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  return (
    <div className="relative w-full flex flex-col">
      {/* مشهد الختام: الأمير وزينب يمسكان بأيدي بعضهما تحت القمر والنجوم */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[500px] rounded-sm overflow-hidden border border-[#dfbe7f]/45 shadow-2xl bg-[#130a18]">
        <AnimeImage
          src={STORY_IMAGES.forever}
          alt="الأمير والأميرة زينب يقفان معاً ممسكين بأيدي بعضهما في حديقة القصر تحت سماء مرصعة بالنجوم والقمر"
          className="absolute inset-0 w-full h-full"
          imgClassName="animate-ken-burns-out"
          fallbackTitle="إلى الأبد"
        />

        <AmbientCanvas mode="starry" className="absolute inset-0 w-full h-full z-10" />

        {/* شهاب مضيء يمر عبر سماء الليل */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute top-[10%] left-[22%] w-40 h-16 z-10 opacity-75"
          viewBox="0 0 160 60"
        >
          <defs>
            <linearGradient id="shootGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fff7e2" stopOpacity="0" />
              <stop offset="100%" stopColor="#fff7e2" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <line x1="10" y1="10" x2="145" y2="48" stroke="url(#shootGrad)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="145" cy="48" r="2.2" fill="#fff7e2" />
        </svg>
      </div>

      {/* الخاتمة الرومانسية المخصصة لزينب */}
      <div className="mt-6 text-center flex flex-col items-center px-2">
        <p
          className={`font-arabic text-xl sm:text-2xl text-[#f3dde5] max-w-3xl leading-[1.9] transition-all duration-1000 ${
            stage >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          «قد تنتهي صفحات هذا الكتاب، لكن حكايتنا لن تنتهي أبداً... لأن أجمل فصول حياتي يبدأ كل يوم بوجودك يا زينب.»
        </p>

        <div className="gold-divider w-48 my-4" />

        <p
          className={`font-arabic text-2xl sm:text-4xl font-bold text-[#f7d894] leading-relaxed transition-all duration-1000 ${
            stage >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          «أحبك يا زينب، اليوم وغداً وإلى الأبد. ❤️»
        </p>
      </div>
    </div>
  );
}
