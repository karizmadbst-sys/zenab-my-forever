import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Volume2, VolumeX } from 'lucide-react';
import { CHAPTERS, toArabicDigits } from './data/storyData';
import type { ChapterId } from './types';
import { romanticAudio } from './audio/romanticAudio';
import { StorybookCover } from './components/StorybookCover';
import { SceneCastle } from './components/SceneCastle';
import { ScenePrincess } from './components/ScenePrincess';
import { SceneRose } from './components/SceneRose';
import { SceneLetter } from './components/SceneLetter';
import { SceneBirthday } from './components/SceneBirthday';
import { SceneForever } from './components/SceneForever';
import { KeepsakeStudio } from './components/KeepsakeStudio';

// أجواء لونية ناعمة مميّزة لكل فصل مع الحفاظ على الهوية الملكية
const CHAPTER_ATMOSPHERES: Record<ChapterId, string> = {
  cover:
    'radial-gradient(circle at 20% 15%, rgba(158,42,71,0.24), transparent 46%), radial-gradient(circle at 80% 12%, rgba(114,83,152,0.25), transparent 48%)',
  castle:
    'radial-gradient(circle at 75% 18%, rgba(223,190,127,0.16), transparent 48%), radial-gradient(circle at 20% 80%, rgba(145,58,86,0.2), transparent 50%)',
  princess:
    'radial-gradient(circle at 28% 22%, rgba(201,179,230,0.22), transparent 48%), radial-gradient(circle at 80% 72%, rgba(232,157,178,0.16), transparent 50%)',
  rose:
    'radial-gradient(circle at 50% 35%, rgba(168,36,68,0.26), transparent 52%), radial-gradient(circle at 50% 85%, rgba(223,190,127,0.14), transparent 45%)',
  letter:
    'radial-gradient(circle at 50% 25%, rgba(223,190,127,0.18), transparent 55%), radial-gradient(circle at 18% 85%, rgba(109,27,48,0.28), transparent 48%)',
  birthday:
    'radial-gradient(circle at 45% 15%, rgba(240,192,110,0.18), transparent 46%), radial-gradient(circle at 75% 80%, rgba(201,95,134,0.22), transparent 50%)',
  forever:
    'radial-gradient(circle at 50% 10%, rgba(118,92,175,0.28), transparent 52%), radial-gradient(circle at 50% 90%, rgba(24,14,34,0.45), transparent 55%)',
};

export default function App() {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [musicOn, setMusicOn] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [storyFinished, setStoryFinished] = useState(false);
  const [bloomKey, setBloomKey] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const activeChapter = CHAPTERS[chapterIndex];
  const isCover = activeChapter.id === 'cover';
  const isLastPage = chapterIndex === CHAPTERS.length - 1;
  const totalPages = CHAPTERS.length - 1;

  const goToChapter = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= CHAPTERS.length || nextIndex === chapterIndex) return;
      setStoryFinished(false);
      setDirection(nextIndex > chapterIndex ? 1 : -1);
      setChapterIndex(nextIndex);
      if (nextIndex > 0) {
        setBloomKey((k) => k + 1);
      }
      romanticAudio.playPageTurn();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [chapterIndex]
  );

  const handleOpenStory = () => {
    setStoryFinished(false);
    romanticAudio.playBookOpen();
    if (!romanticAudio.getPlaying()) {
      romanticAudio.startMusic();
      setMusicOn(true);
    }
    setDirection(1);
    setBloomKey((k) => k + 1);
    setChapterIndex(1);
  };

  const handleFinishStory = () => {
    setStoryFinished(true);
    romanticAudio.playRoseChime();
  };

  const handleToggleMusic = () => {
    const playing = romanticAudio.toggleMusic();
    setMusicOn(playing);
  };

  // تنقّل لوحة المفاتيح باتجاه القراءة العربي
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (studioOpen) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft' && chapterIndex < CHAPTERS.length - 1) {
        if (chapterIndex === 0) {
          handleOpenStory();
        } else {
          goToChapter(chapterIndex + 1);
        }
      } else if (e.key === 'ArrowRight' && chapterIndex > 0) {
        goToChapter(chapterIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  // السحب بالإصبع على الهاتف (باتجاه الكتاب العربي)
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 65) return;
    if (delta > 0 && chapterIndex < CHAPTERS.length - 1) {
      if (chapterIndex === 0) handleOpenStory();
      else goToChapter(chapterIndex + 1);
    } else if (delta < 0 && chapterIndex > 0) {
      goToChapter(chapterIndex - 1);
    }
  };

  const renderScene = (id: ChapterId) => {
    switch (id) {
      case 'castle':
        return <SceneCastle />;
      case 'princess':
        return <ScenePrincess />;
      case 'rose':
        return <SceneRose />;
      case 'letter':
        return <SceneLetter />;
      case 'birthday':
        return <SceneBirthday />;
      case 'forever':
        return <SceneForever />;
      default:
        return null;
    }
  };

  return (
    <div
      dir="rtl"
      className="relative min-h-screen w-full flex flex-col overflow-x-clip transition-all duration-1000"
      style={{ backgroundImage: CHAPTER_ATMOSPHERES[activeChapter.id] }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* وردة حمراء تتفتّح تدريجياً عند الانتقال بين صفحات الكتاب */}
      {bloomKey > 0 && !isCover && (
        <div
          key={bloomKey}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center"
        >
          <svg
            width="130"
            height="130"
            viewBox="0 0 120 120"
            className="anim-rose-bloom drop-shadow-[0_0_24px_rgba(223,190,127,0.45)]"
          >
            <circle cx="60" cy="60" r="46" fill="#8f1837" opacity="0.22" />
            <path d="M60 20 C78 30 88 50 76 74 C68 88 52 88 44 74 C32 50 42 30 60 20 Z" fill="#9e2244" opacity="0.72" />
            <path d="M26 52 C42 38 66 40 80 62 C88 74 72 90 54 84 C36 78 18 66 26 52 Z" fill="#be2f55" opacity="0.65" />
            <path d="M94 52 C78 38 54 40 40 62 C32 74 48 90 66 84 C84 78 102 66 94 52 Z" fill="#cc4367" opacity="0.65" />
            <circle cx="60" cy="58" r="14" fill="#df5b7d" opacity="0.88" />
            <circle cx="60" cy="56" r="7" fill="#f7adc0" opacity="0.92" />
          </svg>
        </div>
      )}

      {/* شريط علوي نظيف من ثلاث مناطق */}
      <header className="sticky top-0 z-40 h-[72px] w-full flex items-center justify-between gap-6 px-5 sm:px-8 lg:px-12 bg-[#180e1c]/85 backdrop-blur-md border-b border-[#dfbe7f]/18">
        <button
          type="button"
          onClick={() => goToChapter(0)}
          className="font-arabic text-2xl sm:text-3xl font-bold text-[#fff7ec] hover:text-[#dfbe7f] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          زينب
        </button>

        <nav
          aria-label="فصول القصة"
          className="hidden lg:flex items-center gap-6 text-sm text-[#d9c5cf]"
        >
          {CHAPTERS.slice(1).map((ch, i) => {
            const idx = i + 1;
            const active = chapterIndex === idx;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => goToChapter(idx)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#f6d99a]' : 'text-[#d9c5cf] hover:text-[#fff7ec]'
                }`}
              >
                {ch.navLabel}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-[#dfbe7f]"
                  />
                )}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setStudioOpen(true)}
            className="py-1 text-[#d9c5cf] hover:text-[#f6d99a] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            الذكريات
          </button>
        </nav>

        <button
          type="button"
          onClick={handleToggleMusic}
          aria-pressed={musicOn}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-[#dfbe7f]/45 bg-[#24152b]/75 text-xs sm:text-sm text-[#f5e3be] hover:bg-[#361f40] hover:border-[#dfbe7f] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {musicOn ? (
            <Volume2 className="w-4 h-4 text-[#f6d99a]" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#cbb6c5]" />
          )}
          <span>{musicOn ? 'الموسيقى تعمل' : 'الموسيقى متوقفة'}</span>
        </button>
      </header>

      {/* محتوى الكتاب التفاعلي */}
      <main className="relative z-10 flex-1 flex flex-col">
        <AnimatePresence mode="wait" custom={direction}>
          {isCover ? (
            <motion.div
              key="cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 flex flex-col"
            >
              <StorybookCover onOpenStory={handleOpenStory} />
            </motion.div>
          ) : (
            <motion.div
              key={activeChapter.id}
              custom={direction}
              initial={{
                opacity: 0,
                rotateY: direction > 0 ? -12 : 12,
                x: direction > 0 ? -36 : 36,
              }}
              animate={{
                opacity: 1,
                rotateY: 0,
                x: 0,
              }}
              exit={{
                opacity: 0,
                rotateY: direction > 0 ? 12 : -12,
                x: direction > 0 ? 36 : -36,
              }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-6 sm:py-8 flex flex-col book-perspective"
            >
              {/* رأس الفصل */}
              <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5 pb-3 border-b border-[#dfbe7f]/20">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-sm text-[#dfbe7f]">{activeChapter.roman}</span>
                  <span aria-hidden="true" className="text-[#dfbe7f]/45">·</span>
                  <h1 className="font-arabic text-3xl sm:text-4xl font-bold text-[#fff8f0]">
                    {activeChapter.chapterTitle}
                  </h1>
                </div>

                <span className="text-sm text-[#e0ccd4] whitespace-nowrap shrink-0">
                  الصفحة {toArabicDigits(chapterIndex)} من {toArabicDigits(totalPages)}
                </span>
              </div>

              <div className="flex-1">{renderScene(activeChapter.id)}</div>

              {storyFinished && isLastPage && (
                <div className="mt-6 px-6 py-5 rounded-sm bg-[#6d1b30]/45 border border-[#dfbe7f]/60 text-center">
                  <p className="font-arabic text-2xl sm:text-3xl text-[#fff7ec] mb-2">
                    كل عامٍ وأنتِ أجمل وطنٍ في هذا العالم يا زينب ❤️
                  </p>
                  <button
                    type="button"
                    onClick={() => goToChapter(0)}
                    className="mt-2 px-5 py-2 rounded-sm border border-[#dfbe7f]/65 text-sm text-[#f7dda4] hover:bg-[#dfbe7f]/15 transition-colors cursor-pointer"
                  >
                    العودة إلى الغلاف
                  </button>
                </div>
              )}

              {/* شريط التنقل السفلي بين صفحات الكتاب */}
              <footer className="mt-8 pt-6 border-t border-[#dfbe7f]/25 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => goToChapter(chapterIndex - 1)}
                  disabled={chapterIndex <= 0}
                  className="inline-flex items-center justify-center gap-2 min-w-[132px] px-5 py-3 rounded-sm border border-[#dfbe7f]/45 bg-[#24152b]/70 text-base text-[#f2dfbc] hover:bg-[#dfbe7f]/15 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>السابق →</span>
                </button>

                <div className="flex flex-col items-center gap-2 order-first sm:order-none w-full sm:w-auto">
                  <span className="text-sm text-[#e7d4dc]">
                    الصفحة {toArabicDigits(chapterIndex)} من {toArabicDigits(totalPages)}
                  </span>
                  <div className="flex items-center gap-2" role="tablist" aria-label="صفحات الكتاب">
                    {CHAPTERS.slice(1).map((ch, i) => {
                      const idx = i + 1;
                      const active = chapterIndex === idx;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => goToChapter(idx)}
                          title={ch.chapterTitle}
                          aria-label={`الانتقال إلى ${ch.chapterTitle}`}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            active
                              ? 'w-7 bg-[#dfbe7f]'
                              : idx < chapterIndex
                                ? 'w-2 bg-[#dfbe7f]/65 hover:bg-[#dfbe7f]'
                                : 'w-2 bg-[#dfbe7f]/25 hover:bg-[#dfbe7f]/55'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                {isLastPage ? (
                  <button
                    type="button"
                    onClick={handleFinishStory}
                    className="inline-flex items-center justify-center gap-2 min-w-[144px] px-6 py-3 rounded-sm bg-gradient-to-r from-[#8c2341] to-[#a83152] border border-[#f0d8a8]/80 text-base font-medium text-[#fff8f0] shadow-[0_10px_28px_-8px_rgba(158,42,71,0.75)] hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Heart className="w-4 h-4 fill-[#f6d48a] text-[#f6d48a]" />
                    <span>النهاية ❤️</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => goToChapter(chapterIndex + 1)}
                    className="inline-flex items-center justify-center gap-2 min-w-[144px] px-6 py-3 rounded-sm bg-gradient-to-r from-[#8c2341] to-[#a83152] border border-[#dfbe7f]/70 text-base font-medium text-[#fff8f0] shadow-[0_10px_28px_-8px_rgba(158,42,71,0.75)] hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>التالي ←</span>
                  </button>
                )}
              </footer>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <KeepsakeStudio isOpen={studioOpen} onClose={() => setStudioOpen(false)} />
    </div>
  );
}
