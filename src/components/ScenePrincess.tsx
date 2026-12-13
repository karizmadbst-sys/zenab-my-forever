import { AmbientCanvas } from './AmbientCanvas';

/**
 * الفصل الثاني: الأميرة زينب على شرفة الورود.
 * رسم أنمي ثنائي الأبعاد متحرك الطبقات:
 * - رمش العين الطبيعي
 * - حركة الشعر المتموج مع النسيم
 * - تنفّس هادئ وحركة الشريط الحريري
 * - ورود الشرفة المتمايلة والأمير ينظر من الأسفل
 */
export function ScenePrincess() {
  return (
    <div className="relative w-full flex flex-col">
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[540px] rounded-sm overflow-hidden border border-[#dfbe7f]/35 shadow-2xl bg-[#2a1632]">
        <svg
          viewBox="0 0 1200 675"
          className="w-full h-full object-cover"
          role="img"
          aria-label="مشهد أنمي متحرك للأميرة زينب واقفة على شرفة القصر المزينة بالورود بينما يتحرك شعرها مع النسيم وينظر إليها الأمير من الحديقة"
        >
          <defs>
            <linearGradient id="balconySky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2c173c" />
              <stop offset="35%" stopColor="#5e2e57" />
              <stop offset="68%" stopColor="#b96d84" />
              <stop offset="100%" stopColor="#f3cca7" />
            </linearGradient>
            <radialGradient id="sunsetHalo" cx="28%" cy="62%" r="48%">
              <stop offset="0%" stopColor="#ffe5be" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#e89db2" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#e89db2" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="gownPink" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f8cfd9" />
              <stop offset="55%" stopColor="#e293aa" />
              <stop offset="100%" stopColor="#b55978" />
            </linearGradient>
            <linearGradient id="hairChestnut" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4f2d27" />
              <stop offset="55%" stopColor="#6c3f34" />
              <stop offset="100%" stopColor="#3c201c" />
            </linearGradient>
            <linearGradient id="stoneGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5b4358" />
              <stop offset="100%" stopColor="#301f31" />
            </linearGradient>
            <radialGradient id="lanternWarm" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff3c2" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#f0bd6e" stopOpacity="0.48" />
              <stop offset="100%" stopColor="#f0bd6e" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="skinTone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fae0d0" />
              <stop offset="100%" stopColor="#ecc2ad" />
            </linearGradient>
          </defs>

          <rect width="1200" height="675" fill="url(#balconySky)" />
          <rect width="1200" height="675" fill="url(#sunsetHalo)" />

          <g transform="translate(215 118)">
            <circle r="30" fill="#fff1d6" opacity="0.92" />
            <circle cx="11" cy="-6" r="26" fill="#462248" />
          </g>

          <g className="anim-cloud" opacity="0.48">
            <path
              d="M40,260 Q140,205 260,235 Q360,190 480,235 Q560,210 640,265 L40,265 Z"
              fill="#f3d4de"
            />
            <path
              d="M720,210 Q830,155 950,195 Q1060,148 1170,210 Z"
              fill="#d8b9e6"
            />
          </g>

          <g fill="#422443" opacity="0.7">
            <polygon points="150,490 165,350 180,490" />
            <polygon points="182,490 212,285 242,490" />
            <rect x="190" y="390" width="44" height="100" />
            <polygon points="245,490 264,340 283,490" />
            <rect x="148" y="425" width="142" height="90" />
            <rect x="206" y="408" width="9" height="18" rx="4" fill="#ffe1a3" opacity="0.85" />
            <rect x="220" y="408" width="9" height="18" rx="4" fill="#ffe1a3" opacity="0.7" />
          </g>

          <path d="M0,515 Q320,468 650,515 T1200,505 L1200,675 L0,675 Z" fill="#211226" />
          <g transform="translate(260, 466)">
            <g className="anim-breathe">
              <path d="M12,42 L4,78 L28,78 L22,42 Z" fill="#130b18" stroke="#dfbe7f" strokeWidth="0.8" />
              <circle cx="16" cy="24" r="9" fill="#160f1c" />
              <path d="M13,17 C16,13 24,14 25,22" stroke="#2c1d34" strokeWidth="2" fill="none" />
              <path d="M22,44 L36,34" stroke="#18101f" strokeWidth="5" strokeLinecap="round" />
            </g>
            <line
              x1="28"
              y1="16"
              x2="450"
              y2="-190"
              stroke="#dfbe7f"
              strokeWidth="1"
              strokeDasharray="4 10"
              opacity="0.28"
            />
          </g>

          <path
            d="M495,675 L495,120 Q495,20 795,20 L1200,20 L1200,675 L1085,675 L1085,180 Q1085,95 815,95 Q575,95 575,200 L575,675 Z"
            fill="url(#stoneGrad)"
            stroke="#dfbe7f"
            strokeOpacity="0.28"
            strokeWidth="2"
          />

          <g transform="translate(615, 160)">
            <line x1="0" y1="-65" x2="0" y2="10" stroke="#241522" strokeWidth="3" />
            <circle cx="0" cy="36" r="56" fill="url(#lanternWarm)" className="anim-lantern" />
            <rect x="-13" y="18" width="26" height="34" rx="5" fill="#fff0be" stroke="#301824" strokeWidth="2.5" />
            <path d="M-17,18 L0,6 L17,18 Z" fill="#2a1622" />
            <path d="M-14,52 L14,52 L9,59 L-9,59 Z" fill="#2a1622" />
          </g>

          <g transform="translate(690, 128)" className="anim-breathe">
            <g className="anim-hair-slow" style={{ transformOrigin: '132px 105px' }}>
              <path
                d="M126,95 C178,108 214,175 210,275 C208,332 238,382 222,425 C200,400 185,360 176,315 C168,268 135,235 120,175 Z"
                fill="url(#hairChestnut)"
              />
              <path
                d="M168,140 C218,175 246,245 234,335 C228,370 252,408 238,442"
                stroke="#301715"
                strokeWidth="2.2"
                fill="none"
                opacity="0.55"
              />
              <path
                d="M148,132 C192,165 206,240 198,325"
                stroke="#915d4e"
                strokeWidth="2.5"
                fill="none"
                opacity="0.4"
              />
            </g>

            <g className="anim-ribbon" style={{ transformOrigin: '165px 258px' }}>
              <path
                d="M164,258 C218,246 266,272 315,248 C292,282 238,298 164,274 Z"
                fill="#f4b7c9"
                stroke="#dfbe7f"
                strokeWidth="0.9"
              />
            </g>

            <path
              d="M90,280 C62,360 44,445 34,535 L235,535 C215,435 190,348 162,280 Z"
              fill="url(#gownPink)"
              stroke="#5c283d"
              strokeWidth="1.5"
            />
            <path
              d="M106,282 C92,360 88,442 84,535 L164,535 C154,442 150,360 144,282 Z"
              fill="#fdf3ea"
              opacity="0.92"
            />
            <path
              d="M108,295 Q98,400 94,525 M144,295 Q150,400 156,525"
              stroke="#dfbe7f"
              strokeWidth="1.6"
              fill="none"
              opacity="0.85"
            />

            <path
              d="M96,192 L156,192 L162,282 L90,282 Z"
              fill="#e79bb1"
              stroke="#5c283d"
              strokeWidth="1.3"
            />
            <path d="M105,192 L147,192 L142,272 L110,272 Z" fill="#fcf1e6" />
            <path
              d="M110,204 L142,204 M111,222 L141,222 M112,240 L140,240 M112,258 L140,258"
              stroke="#dfbe7f"
              strokeWidth="1.2"
              opacity="0.78"
            />

            <path
              d="M100,196 C72,216 54,258 44,300 L68,308 C80,270 92,246 106,225 Z"
              fill="#f8dce3"
              stroke="#5c283d"
              strokeWidth="1.2"
            />
            <path
              d="M46,298 C34,316 18,328 2,334 C6,342 22,340 36,334 L54,308 Z"
              fill="url(#skinTone)"
            />

            <path d="M117,156 L138,156 L140,196 L114,196 Z" fill="url(#skinTone)" />
            <path d="M112,188 Q127,199 144,188" fill="none" stroke="#dfbe7f" strokeWidth="1.8" />
            <circle cx="127" cy="197" r="2.6" fill="#fff2d2" stroke="#dfbe7f" strokeWidth="0.9" />

            <path
              d="M94,104 C92,135 96,158 112,172 C122,178 142,169 152,148 C158,129 156,100 135,90 C114,82 96,89 94,104 Z"
              fill="url(#skinTone)"
              stroke="#5a3630"
              strokeWidth="1.2"
            />

            <ellipse cx="105" cy="142" rx="9" ry="4.5" fill="#ea8fa8" opacity="0.34" />
            <ellipse cx="136" cy="142" rx="7" ry="4" fill="#ea8fa8" opacity="0.28" />

            <g transform="translate(106, 127)">
              <ellipse cx="0" cy="0" rx="8.5" ry="7.2" fill="#fffaf5" />
              <ellipse cx="-1.5" cy="0.5" rx="5.2" ry="6" fill="#5c3322" />
              <ellipse cx="-1.5" cy="1.8" rx="3.4" ry="3.2" fill="#9a5c32" />
              <circle cx="-1.8" cy="0" r="2.2" fill="#20110c" />
              <circle cx="1.8" cy="-2.6" r="1.8" fill="#ffffff" />
              <circle cx="-3.5" cy="2.6" r="1" fill="#ffeec9" />
              <path d="M-9,-2 Q-1,-9 9,-1" stroke="#2c1714" strokeWidth="2.4" strokeLinecap="round" fill="none" />
              <rect x="-9.5" y="-8" width="19" height="16.5" rx="7" fill="#f4d5c3" className="anim-blink" />
            </g>

            <g transform="translate(134, 128) scale(0.84, 0.94)">
              <ellipse cx="0" cy="0" rx="7.5" ry="6.8" fill="#fffaf5" />
              <ellipse cx="-1.5" cy="0.5" rx="4.8" ry="5.6" fill="#5c3322" />
              <ellipse cx="-1.5" cy="1.8" rx="3.2" ry="3" fill="#9a5c32" />
              <circle cx="-1.6" cy="0" r="2" fill="#20110c" />
              <circle cx="1.6" cy="-2.4" r="1.6" fill="#ffffff" />
              <path d="M-8,-2 Q-1,-8.5 8,-1" stroke="#2c1714" strokeWidth="2.2" strokeLinecap="round" fill="none" />
              <rect x="-9" y="-8" width="18" height="16" rx="7" fill="#f4d5c3" className="anim-blink" />
            </g>

            <path d="M97,114 Q105,110 113,113" stroke="#4f2d27" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            <path d="M126,115 Q134,112 141,115" stroke="#4f2d27" strokeWidth="1.4" fill="none" strokeLinecap="round" />
            <path d="M114,137 L111,146 L115,147" stroke="#c3927d" strokeWidth="1.1" fill="none" strokeLinecap="round" />
            <path d="M110,156 Q119,163 128,155" stroke="#b95f70" strokeWidth="2" fill="none" strokeLinecap="round" />

            <g className="anim-hair" style={{ transformOrigin: '126px 90px' }}>
              <path
                d="M84,118 C82,78 122,58 156,74 C180,86 184,124 172,158 C164,130 156,105 138,94 C118,86 98,96 84,118 Z"
                fill="url(#hairChestnut)"
                stroke="#301815"
                strokeWidth="1.1"
              />
              <path d="M90,104 C82,126 78,158 88,186 C70,168 68,128 84,96 Z" fill="#5c352d" />
              <path
                d="M92,102 C100,116 108,118 116,96 C122,114 130,118 136,96 C146,115 154,115 158,95"
                stroke="#3a1d19"
                strokeWidth="1.6"
                fill="#5c352d"
              />
              <path
                d="M104,78 Q128,68 152,82"
                stroke="#b07b68"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
                opacity="0.55"
              />
              <g transform="translate(152, 98)">
                <path d="M-8,-6 Q0,2 10,-2" stroke="#dfbe7f" strokeWidth="1.6" fill="none" />
                <circle cx="-4" cy="-3" r="3.4" fill="#fff7ec" stroke="#dfbe7f" strokeWidth="0.9" />
                <circle cx="3" cy="1" r="4" fill="#f7c8d6" stroke="#dfbe7f" strokeWidth="0.9" />
                <circle cx="10" cy="-2" r="2.8" fill="#fff7ec" stroke="#dfbe7f" strokeWidth="0.9" />
              </g>
            </g>
          </g>

          <g>
            <rect x="492" y="458" width="600" height="22" rx="3" fill="#6a4f66" stroke="#dfbe7f" strokeOpacity="0.4" />
            <rect x="492" y="480" width="600" height="195" fill="url(#stoneGrad)" />
            {[545, 625, 705, 785, 865, 945, 1025].map((bx) => (
              <g key={bx} opacity="0.72">
                <rect x={bx} y="492" width="28" height="125" rx="14" fill="#2c1b2e" stroke="#856982" strokeOpacity="0.45" />
              </g>
            ))}
          </g>

          <g className="anim-sway" style={{ transformOrigin: '520px 460px' }}>
            <path d="M510,500 Q540,445 610,468 Q670,490 710,455" fill="none" stroke="#3c2630" strokeWidth="4" />
            <circle cx="545" cy="458" r="18" fill="#8f213d" />
            <circle cx="543" cy="456" r="10" fill="#d96b88" />
            <circle cx="578" cy="466" r="15" fill="#d7708e" />
            <circle cx="576" cy="464" r="8" fill="#f7c8d6" />
            <circle cx="628" cy="472" r="14" fill="#9e2a47" />
            <circle cx="627" cy="470" r="7" fill="#e89db2" />
            <circle cx="678" cy="464" r="12" fill="#e593aa" />
          </g>

          <g className="anim-sway" style={{ transformOrigin: '1080px 300px', animationDelay: '1.2s' }}>
            <circle cx="1078" cy="180" r="20" fill="#8f213d" />
            <circle cx="1076" cy="178" r="10" fill="#df6e8c" />
            <circle cx="1048" cy="212" r="16" fill="#e593aa" />
            <circle cx="1046" cy="210" r="8" fill="#fae0e8" />
            <circle cx="1088" cy="260" r="17" fill="#9e2a47" />
            <circle cx="1062" cy="304" r="14" fill="#cf5d7d" />
            <circle cx="1082" cy="446" r="19" fill="#8f213d" />
            <circle cx="1048" cy="464" r="14" fill="#e89db2" />
          </g>
        </svg>

        <AmbientCanvas mode="petals" className="absolute inset-0 w-full h-full z-10" />
      </div>

      {/* نص عربي واضح أسفل الصورة دون تداخل */}
      <div className="mt-6 text-center max-w-3xl mx-auto px-2">
        <p className="font-arabic text-2xl sm:text-3xl text-[#fff8f0] leading-relaxed">
          «ثم أشرقتِ في سمائي يا زينب... فكنتِ أجمل فصلٍ في حكايتي.»
        </p>
      </div>
    </div>
  );
}
