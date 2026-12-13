import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { ROSE_BEATS, STORY_IMAGES, toArabicDigits } from '../data/storyData';
import { romanticAudio } from '../audio/romanticAudio';
import { AmbientCanvas } from './AmbientCanvas';
import { AnimeImage } from './AnimeImage';

export function SceneRose() {
  const [beat, setBeat] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [showPainting, setShowPainting] = useState(false);

  // تشغيل متسلسل لجميع الحركات الـ ١١ داخل المشهد فقط (لا ينتقل للصفحة التالية تلقائيًا)
  useEffect(() => {
    if (!playing || showPainting) return;
    const delay = beat === 0 ? 2200 : beat === 7 ? 2100 : beat === 10 ? 2600 : 1750;
    const id = window.setTimeout(() => {
      if (beat < 10) {
        const next = beat + 1;
        setBeat(next);
        if (next === 7) {
          romanticAudio.playRoseChime();
        }
      } else {
        setShowPainting(true);
        setPlaying(false);
      }
    }, delay);
    return () => window.clearTimeout(id);
  }, [beat, playing, showPainting]);

  const handleReplay = () => {
    setShowPainting(false);
    setBeat(0);
    setPlaying(true);
  };

  const princeX = beat === 0 ? 225 : 405;
  const isWalking = beat === 0;
  const isKneeling = beat >= 3;
  const princeYOffset = isKneeling ? 56 : 0;
  const princeHeadTilt = beat >= 4 ? -9 : beat === 2 ? -2 : 0;

  const princeArmDeg =
    beat < 4 ? 14 : beat === 4 ? -28 : beat === 5 ? -56 : beat <= 7 ? -62 : -22;

  const roseInPrinceHand = beat >= 4 && beat <= 7;
  const roseInZenabHand = beat >= 8;

  const zenabTurnScale = beat === 0 ? -1 : 1;
  const zenabArmDeg =
    beat < 6 ? 12 : beat === 6 ? -18 : beat === 7 ? 42 : beat >= 8 ? 22 : 12;
  const zenabSmiling = beat >= 6;
  const blushOpacity = beat >= 6 ? 0.58 : 0.28;

  const activeBeatInfo = ROSE_BEATS[beat] ?? ROSE_BEATS[0];

  return (
    <div className="relative w-full flex flex-col">
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[520px] rounded-sm overflow-hidden border border-[#dfbe7f]/40 shadow-2xl bg-[#22112a]">
        {/* === الطبقة ١: العرض المتسلسل المتحرك من ١١ حركة === */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            showPainting ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <svg
            viewBox="0 0 1200 675"
            className="w-full h-full object-cover"
            role="img"
            aria-label="مشهد أنمي متسلسل من ١١ حركة: الأمير يمشي نحو الأميرة زينب ويركع ويقدم لها وردة حمراء فتتسلمها بيدها"
          >
            <defs>
              <linearGradient id="roseSky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#261233" />
                <stop offset="42%" stopColor="#5e2950" />
                <stop offset="78%" stopColor="#b9677f" />
                <stop offset="100%" stopColor="#efd1b2" />
              </linearGradient>
              <radialGradient id="coupleAura" cx="50%" cy="56%" r="36%">
                <stop offset="0%" stopColor="#ffe5ae" stopOpacity={beat >= 10 ? 0.85 : beat >= 7 ? 0.42 : 0.14} />
                <stop offset="55%" stopColor="#e89db2" stopOpacity={beat >= 9 ? 0.28 : 0.08} />
                <stop offset="100%" stopColor="#e89db2" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="pathGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5e4359" />
                <stop offset="100%" stopColor="#2e1d2f" />
              </linearGradient>
              <linearGradient id="princeCoat" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#25192a" />
                <stop offset="100%" stopColor="#120b16" />
              </linearGradient>
              <linearGradient id="zenabDress" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#f9d0db" />
                <stop offset="55%" stopColor="#e294ab" />
                <stop offset="100%" stopColor="#b05875" />
              </linearGradient>
              <linearGradient id="zenabHair" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#4f2c26" />
                <stop offset="100%" stopColor="#6f4136" />
              </linearGradient>
            </defs>

            <rect width="1200" height="675" fill="url(#roseSky)" />
            <circle cx="940" cy="112" r="24" fill="#fff2d7" opacity="0.9" />
            <circle cx="950" cy="106" r="21" fill="#462044" />

            <g fill="#42213f" opacity="0.52">
              <polygon points="505,460 520,315 535,460" />
              <polygon points="535,460 568,245 601,460" />
              <polygon points="602,460 622,320 642,460" />
              <rect x="515" y="365" width="120" height="105" />
              <rect x="562" y="330" width="12" height="22" rx="6" fill="#ffdf9e" opacity="0.8" />
            </g>

            <path d="M0,430 Q300,380 600,425 T1200,415 L1200,675 L0,675 Z" fill="#2b172c" />
            <path d="M0,495 Q600,468 1200,495 L1200,675 L0,675 Z" fill="url(#pathGrad)" />

            <path
              d="M205,530 L205,220 Q600,40 995,220 L995,530"
              fill="none"
              stroke="#241422"
              strokeWidth="12"
            />
            {[
              { x: 245, y: 268 },
              { x: 955, y: 268 },
            ].map((l) => (
              <g key={l.x} transform={`translate(${l.x}, ${l.y})`}>
                <circle r="48" fill="#ffd98a" opacity="0.32" className="anim-lantern" />
                <rect x="-11" y="-12" width="22" height="30" rx="4" fill="#fff0bd" stroke="#2d1724" strokeWidth="2" />
                <path d="M-15,-12 L0,-24 L15,-12 Z" fill="#241422" />
              </g>
            ))}

            <rect width="1200" height="675" fill="url(#coupleAura)" style={{ transition: 'opacity 1s ease' }} />

            <g>
              {[110, 155, 200, 1005, 1055, 1105].map((rx, idx) => (
                <g key={rx} transform={`translate(${rx}, ${485 + (idx % 2) * 18})`}>
                  <circle r="19" fill={idx % 2 === 0 ? '#8f213d' : '#d66f8d'} />
                  <circle cx="-2" cy="-2" r="9" fill={idx % 2 === 0 ? '#dc6c89' : '#f7cbd7'} />
                </g>
              ))}
            </g>

            {/* الأمير */}
            <g
              style={{
                transform: `translate(${princeX}px, ${215 + princeYOffset}px)`,
                transition: isWalking
                  ? 'transform 2.1s cubic-bezier(0.25, 0.9, 0.35, 1)'
                  : 'transform 0.95s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <g className={isWalking ? 'anim-walk-bob' : ''}>
                {isKneeling ? (
                  <g>
                    <path
                      d="M52,188 L12,248 L-28,248"
                      fill="none"
                      stroke="#140c18"
                      strokeWidth="26"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M66,184 L124,186 L124,248"
                      fill="none"
                      stroke="#221629"
                      strokeWidth="26"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <ellipse cx="132" cy="252" rx="22" ry="9" fill="#110a14" />
                    <ellipse cx="-32" cy="252" rx="18" ry="8" fill="#110a14" />
                  </g>
                ) : (
                  <g>
                    <g className={isWalking ? 'anim-walk-leg-b' : ''} style={{ transformOrigin: '60px 186px' }}>
                      <rect x="49" y="186" width="24" height="114" rx="10" fill="#150d1a" />
                      <ellipse cx="64" cy="304" rx="20" ry="8" fill="#100914" />
                    </g>
                    <g className={isWalking ? 'anim-walk-leg-a' : ''} style={{ transformOrigin: '72px 186px' }}>
                      <rect x="61" y="186" width="24" height="114" rx="10" fill="#231729" />
                      <ellipse cx="77" cy="304" rx="21" ry="8" fill="#160f1c" />
                    </g>
                  </g>
                )}

                <path
                  d="M42,145 L18,225 L52,208 L80,224 L92,145 Z"
                  fill="url(#princeCoat)"
                  stroke="#dfbe7f"
                  strokeWidth="1.2"
                />

                <path
                  d="M44,82 L94,82 L96,192 L40,192 Z"
                  fill="url(#princeCoat)"
                  stroke="#dfbe7f"
                  strokeWidth="1.3"
                />
                <path
                  d="M52,88 L76,120 M84,88 L78,120 M50,104 L60,112 M84,104 L76,112"
                  stroke="#dfbe7f"
                  strokeWidth="1.6"
                  fill="none"
                  opacity="0.88"
                />
                {[126, 146, 166].map((by) => (
                  <circle key={by} cx="76" cy={by} r="2.6" fill="#dfbe7f" />
                ))}
                <path d="M74,80 L90,80 L86,108 L72,108 Z" fill="#fcf5ec" />
                <circle cx="82" cy="90" r="3.4" fill="#dfbe7f" />

                <path
                  d="M48,94 L30,152 L48,162"
                  fill="none"
                  stroke="#18101e"
                  strokeWidth="19"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                <g
                  style={{
                    transform: `translate(68px, 48px) rotate(${princeHeadTilt}deg)`,
                    transition: 'transform 0.85s ease',
                  }}
                >
                  <rect x="-10" y="14" width="20" height="28" rx="6" fill="#f3d4c2" />
                  <path
                    d="M-24,-10 C-24,18 -10,32 10,30 C24,26 28,6 24,-14 C18,-32 -18,-32 -24,-10 Z"
                    fill="#f6dac8"
                    stroke="#59362e"
                    strokeWidth="1.2"
                  />
                  <ellipse cx="11" cy="2" rx="6" ry="5.5" fill="#fffaf5" />
                  <ellipse cx="12.5" cy="2.5" rx="3.6" ry="4.5" fill="#1d1828" />
                  <circle cx="13.8" cy="0.5" r="1.4" fill="#ffffff" />
                  <path d="M5,-4 Q12,-8 19,-2" stroke="#140f1c" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                  <path d="M6,17 Q14,21 20,15" stroke="#a6645f" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                  <path
                    d="M-28,-4 C-30,-32 6,-42 28,-22 C34,-14 34,-2 28,2 C22,-10 10,-16 -2,-10 C-14,-2 -16,12 -18,22 C-26,14 -28,4 -28,-4 Z"
                    fill="#120e1a"
                    stroke="#2f2540"
                    strokeWidth="0.9"
                  />
                </g>

                <g
                  style={{
                    transform: `translate(86px, 98px) rotate(${princeArmDeg}deg)`,
                    transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <rect x="-8" y="0" width="19" height="92" rx="9" fill="#211526" stroke="#dfbe7f" strokeWidth="0.9" />
                  <rect x="-9" y="76" width="21" height="12" rx="3" fill="#2c1d30" stroke="#dfbe7f" strokeWidth="1.2" />
                  <circle cx="2" cy="98" r="10.5" fill="#f5d8c6" stroke="#623c34" strokeWidth="1" />

                  {roseInPrinceHand && (
                    <g transform="translate(8, 96) rotate(48)">
                      <line x1="0" y1="26" x2="0" y2="-56" stroke="#356639" strokeWidth="4.2" strokeLinecap="round" />
                      <ellipse cx="-10" cy="-22" rx="10" ry="4.5" transform="rotate(-28 -10 -22)" fill="#457d47" />
                      <ellipse cx="10" cy="-34" rx="9" ry="4" transform="rotate(24 10 -34)" fill="#457d47" />
                      <circle cx="0" cy="-64" r="24" fill="#ffe19e" opacity="0.28" className="anim-lantern" />
                      <circle cx="0" cy="-64" r="16" fill="#8f1837" />
                      <circle cx="-4" cy="-66" r="10" fill="#be284d" />
                      <circle cx="4" cy="-62" r="9" fill="#ab2042" />
                      <circle cx="0" cy="-65" r="6" fill="#e65378" />
                      <path d="M-4,-65 Q0,-70 4,-65 Q0,-61 -4,-65" fill="#ff9bb4" opacity="0.7" />
                    </g>
                  )}
                </g>
              </g>
            </g>

            {/* الأميرة زينب */}
            <g style={{ transform: `translate(740px, 215px)` }}>
              <g
                className="anim-breathe"
                style={{
                  transform: `scaleX(${zenabTurnScale})`,
                  transformOrigin: '60px 160px',
                  transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <g className="anim-hair-slow" style={{ transformOrigin: '66px 50px' }}>
                  <path
                    d="M52,32 C108,38 134,112 128,215 C112,202 98,176 88,136 C74,98 62,62 52,32 Z"
                    fill="url(#zenabHair)"
                  />
                </g>

                <path
                  d="M28,158 C8,224 -8,272 -18,312 L144,312 C128,266 108,216 90,158 Z"
                  fill="url(#zenabDress)"
                  stroke="#5b283d"
                  strokeWidth="1.4"
                />
                <path
                  d="M42,162 C32,222 24,272 20,312 L78,312 C74,264 70,214 66,162 Z"
                  fill="#fdf3ea"
                  opacity="0.92"
                />
                <path d="M40,174 Q28,242 26,306" stroke="#dfbe7f" strokeWidth="1.4" fill="none" />

                <path d="M36,84 L82,84 L90,162 L28,162 Z" fill="#e79bb1" stroke="#5b283d" strokeWidth="1.2" />
                <path d="M38,84 L64,84 L62,154 L36,154 Z" fill="#fcf1e6" />

                <g
                  style={{
                    transform: `translate(46px, 98px) rotate(${zenabArmDeg}deg)`,
                    transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  <rect x="-8" y="0" width="16" height="86" rx="8" fill="#f9e2e8" stroke="#c78399" strokeWidth="1" />
                  <circle cx="0" cy="92" r="9.5" fill="#f8dcc9" stroke="#7d4f43" strokeWidth="0.9" />

                  {roseInZenabHand && (
                    <g transform="translate(-8, 92) rotate(-28)">
                      <line x1="0" y1="22" x2="0" y2="-54" stroke="#356639" strokeWidth="4" strokeLinecap="round" />
                      <ellipse cx="-10" cy="-20" rx="9" ry="4.2" transform="rotate(-26 -10 -20)" fill="#457d47" />
                      <circle cx="0" cy="-62" r="24" fill="#ffe19e" opacity="0.34" className="anim-lantern" />
                      <circle cx="0" cy="-62" r="15.5" fill="#8f1837" />
                      <circle cx="-3.5" cy="-64" r="9.5" fill="#be284d" />
                      <circle cx="3.5" cy="-60" r="8.5" fill="#ab2042" />
                      <circle cx="0" cy="-63" r="5.5" fill="#e65378" />
                    </g>
                  )}
                </g>

                <g transform="translate(56, 48)">
                  <rect x="-8" y="14" width="17" height="26" rx="6" fill="#f8dcc9" />
                  <path
                    d="M-24,-10 C-24,18 -14,32 6,30 C22,26 26,6 22,-14 C16,-32 -18,-32 -24,-10 Z"
                    fill="#fae0d0"
                    stroke="#613a32"
                    strokeWidth="1.2"
                  />
                  <ellipse
                    cx="-8"
                    cy="11"
                    rx="7.5"
                    ry="4"
                    fill="#e77f9c"
                    opacity={blushOpacity}
                    style={{ transition: 'opacity 0.7s ease' }}
                  />
                  <g transform="translate(-10, 2)">
                    <ellipse cx="0" cy="0" rx="6.8" ry="6" fill="#fffaf5" />
                    <ellipse cx="-1.2" cy="0.6" rx="4.1" ry="4.8" fill="#5e3322" />
                    <circle cx="-1.4" cy="0.2" r="2" fill="#20110c" />
                    <circle cx="1.2" cy="-2" r="1.6" fill="#ffffff" />
                    <path d="M-7,-2 Q0,-7.5 7,-1" stroke="#2c1714" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                    <rect x="-8" y="-7" width="16" height="14" rx="6" fill="#f7d9c7" className="anim-blink" />
                  </g>
                  <path
                    d={zenabSmiling ? 'M-16,16 Q-9,24 -2,16' : 'M-15,17 Q-9,20 -3,16'}
                    stroke="#b9566c"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <g className="anim-hair" style={{ transformOrigin: '0px -24px' }}>
                    <path
                      d="M-26,-6 C-26,-34 12,-42 28,-20 C34,-10 34,8 26,20 C20,-2 6,-12 -10,-8 C-18,-6 -22,-2 -26,-6 Z"
                      fill="url(#zenabHair)"
                    />
                    <circle cx="12" cy="-16" r="3.4" fill="#fff7ec" stroke="#dfbe7f" strokeWidth="0.9" />
                    <circle cx="18" cy="-12" r="3.8" fill="#f7c8d6" stroke="#dfbe7f" strokeWidth="0.9" />
                  </g>
                </g>
              </g>
            </g>

            {/* وهج نظرات الحب بين الأمير وزينب عند التقاء عينيهما */}
            {beat >= 8 && (
              <g aria-hidden="true" opacity="0.72">
                <line
                  x1="500"
                  y1="322"
                  x2="778"
                  y2="265"
                  stroke="#ffe6ad"
                  strokeWidth="1.5"
                  strokeDasharray="3 8"
                />
                <circle cx="640" cy="294" r="34" fill="#ffe4a3" opacity="0.22" className="anim-lantern" />
              </g>
            )}

            {beat >= 10 && (
              <circle
                cx="600"
                cy="380"
                r="140"
                fill="none"
                stroke="#f6d99a"
                strokeWidth="3"
                className="anim-burst"
                style={{ transformOrigin: '600px 380px' }}
              />
            )}
          </svg>
        </div>

        {/* === الطبقة ٢: اللوحة المرسومة الختامية === */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            showPainting ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <AnimeImage
            src={STORY_IMAGES.rose}
            alt="الأمير راكعاً في الحديقة يقدم وردة حمراء متألقة إلى الأميرة زينب المبتسمة"
            className="w-full h-full"
            imgClassName="animate-ken-burns-in"
            fallbackTitle="الوردة الحمراء"
          />
        </div>

        <AmbientCanvas
          mode={beat >= 9 || showPainting ? 'rose-burst' : 'petals'}
          className="absolute inset-0 w-full h-full z-10"
        />
      </div>

      {/* شريط التحكم باللحظات الـ ١١ أسفل الصورة مباشرة دون تداخل */}
      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-sm sm:text-base text-[#f5dde4]">
          <span className="text-[#dfbe7f] ml-2">
            {showPainting ? 'اللوحة الختامية' : `اللحظة ${toArabicDigits(beat + 1)} من ١١`}
          </span>
          <span className="text-[#dfbe7f]/50 ml-2">·</span>
          <span>
            {showPainting
              ? 'مدّت يدها وأخذت الوردة، فأضاءت الحديقة بأكملها.'
              : activeBeatInfo.caption}
          </span>
        </p>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (showPainting) {
                setShowPainting(false);
                setPlaying(true);
              } else {
                setPlaying((p) => !p);
              }
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-[#24152b] border border-[#dfbe7f]/50 text-xs sm:text-sm text-[#fff4e4] hover:bg-[#3a2042] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {playing && !showPainting ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{playing && !showPainting ? 'إيقاف مؤقت' : 'تشغيل'}</span>
          </button>
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-[#24152b] border border-[#dfbe7f]/50 text-xs sm:text-sm text-[#fff4e4] hover:bg-[#3a2042] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>إعادة العرض</span>
          </button>
          <button
            type="button"
            onClick={() => setShowPainting((v) => !v)}
            className="px-3.5 py-2 rounded-sm bg-[#6d1b30] border border-[#dfbe7f]/60 text-xs sm:text-sm text-[#fff4e4] hover:bg-[#8c2341] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showPainting ? 'مشاهدة الحركة' : 'عرض اللوحة'}
          </button>
        </div>
      </div>

      {/* شريط التقدم التفاعلي للحركات الـ ١١ */}
      <div className="mt-3 flex items-center gap-1" role="tablist" aria-label="خطوات مشهد الوردة">
        {ROSE_BEATS.map((item, idx) => (
          <button
            key={item.label}
            type="button"
            onClick={() => {
              setShowPainting(false);
              setPlaying(false);
              setBeat(idx);
              if (idx === 7) romanticAudio.playRoseChime();
            }}
            title={item.label}
            aria-label={`الانتقال إلى الحركة ${toArabicDigits(idx + 1)}: ${item.label}`}
            className={`flex-1 h-2 rounded-xs transition-all cursor-pointer ${
              showPainting || idx <= beat
                ? 'bg-[#dfbe7f]'
                : 'bg-[#dfbe7f]/25 hover:bg-[#dfbe7f]/50'
            }`}
          />
        ))}
      </div>

      {/* الاقتباس الرومانسي بالعربية */}
      <blockquote className="mt-6 pt-5 border-t border-[#dfbe7f]/20 text-center max-w-3xl mx-auto">
        <p className="font-arabic text-xl sm:text-2xl text-[#f7e7eb] leading-relaxed">
          «لو استطعتُ أن أهديكِ شيئاً واحداً في هذا العالم، لأهديتكِ القدرة على أن تري نفسكِ بعيني؛ عندها فقط ستدركين كم أنتِ مميزة في قلبي يا زينب.»
        </p>
      </blockquote>
    </div>
  );
}
