import React from 'react';
import { motion } from 'framer-motion';

/**
 * Hero floating animated clock & circular ring badge
 */
export const HeroClockRingGraphic: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`bg-white/95 backdrop-blur-sm rounded-2xl p-3.5 shadow-lg border border-[#6424D9]/15 flex items-center gap-3 ${className}`}
  >
    <div className="relative w-12 h-12 shrink-0">
      <svg viewBox="0 0 48 48" className="w-full h-full -rotate-90" aria-hidden="true">
        <circle cx="24" cy="24" r="19" fill="none" stroke="#F4F0FF" strokeWidth="4.5" />
        <motion.circle
          cx="24"
          cy="24"
          r="19"
          fill="none"
          stroke="#6424D9"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray={119.4}
          initial={{ strokeDashoffset: 119.4 }}
          animate={{ strokeDashoffset: 36 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      {/* Inner animated clock hands */}
      <svg viewBox="0 0 48 48" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <line x1="24" y1="24" x2="24" y2="15" stroke="#171B4B" strokeWidth="2.2" strokeLinecap="round" />
        <motion.line
          x1="24"
          y1="24"
          x2="31"
          y2="24"
          stroke="#EA580C"
          strokeWidth="2.2"
          strokeLinecap="round"
          style={{ originX: '24px', originY: '24px' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
        <circle cx="24" cy="24" r="2" fill="#171B4B" />
      </svg>
    </div>
    <div className="pr-1">
      <p className="text-[11px] font-semibold text-[#6424D9]">Daily Awareness</p>
      <p className="font-mono tabular-nums text-sm font-extrabold text-[#171B4B]">
        2h 40m tracked
      </p>
    </div>
  </div>
);

/**
 * Animated Hero Illustration: subtle clock tick, gentle scroll waves, and blooming reclaimed time.
 */
export const HeroTimeIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 480 380"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Animated illustration showing scrolling minutes transforming into reclaimed time"
  >
    <motion.circle
      cx="245"
      cy="190"
      r="156"
      fill="#EAF6FF"
      animate={{ scale: [1, 1.03, 1] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.circle
      cx="322"
      cy="130"
      r="92"
      fill="#F4F0FF"
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    />

    <path
      d="M40 286C95 248 168 258 232 280C296 302 375 304 440 264"
      stroke="#CFE7FA"
      strokeWidth="3"
      strokeLinecap="round"
    />

    {/* Left: Scrolling moments card */}
    <motion.g
      transform="translate(32, 96)"
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <rect x="0" y="0" width="132" height="168" rx="22" fill="#FFFFFF" stroke="#DCE7F5" strokeWidth="1.5" />
      <rect x="16" y="18" width="96" height="8" rx="4" fill="#F4F0FF" />
      <rect x="16" y="34" width="64" height="8" rx="4" fill="#EAF6FF" />

      <motion.path
        d="M24 74C38 58 56 58 68 74C80 90 98 90 108 74"
        stroke="#F59E0B"
        strokeWidth="3.5"
        strokeLinecap="round"
        animate={{ pathLength: [0.4, 1, 0.4] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <path
        d="M24 98C38 82 56 82 68 98C80 114 98 114 108 98"
        stroke="#3978E8"
        strokeOpacity="0.45"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="20" y="126" width="92" height="24" rx="8" fill="#FEF3C7" />
      <text
        x="66"
        y="142"
        textAnchor="middle"
        fill="#B45309"
        fontSize="11"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        30m / day
      </text>
    </motion.g>

    {/* Connecting flow path + Animated Clock */}
    <path
      d="M174 176C215 130 272 130 314 176"
      stroke="#6424D9"
      strokeWidth="2.5"
      strokeDasharray="6 6"
      strokeLinecap="round"
    />
    <circle cx="244" cy="142" r="24" fill="#6424D9" />
    <line x1="244" y1="142" x2="244" y2="130" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
    <motion.line
      x1="244"
      y1="142"
      x2="253"
      y2="142"
      stroke="#FBBF24"
      strokeWidth="2.4"
      strokeLinecap="round"
      style={{ originX: '244px', originY: '142px' }}
      animate={{ rotate: 360 }}
      transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
    />

    {/* Right: Reclaimed Time Card */}
    <motion.g
      transform="translate(304, 74)"
      animate={{ y: [0, 5, 0] }}
      transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <rect x="0" y="0" width="144" height="196" rx="24" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="2" />
      <circle cx="72" cy="64" r="34" fill="#ECFDF5" />
      <motion.circle
        cx="72"
        cy="56"
        r="13"
        fill="#F59E0B"
        fillOpacity="0.88"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <path d="M54 80C64 68 82 68 92 80C82 88 64 88 54 80Z" fill="#10B981" />
      <rect x="22" y="114" width="100" height="10" rx="5" fill="#171B4B" fillOpacity="0.85" />
      <rect x="34" y="132" width="76" height="8" rx="4" fill="#171B4B" fillOpacity="0.2" />
      <rect x="22" y="154" width="100" height="24" rx="10" fill="#D1FAE5" />
      <text
        x="72"
        y="170"
        textAnchor="middle"
        fill="#065F46"
        fontSize="11"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Time Reclaimed
      </text>
    </motion.g>
  </svg>
);

/**
 * Section 2: Clock, 30-day Calendar Grid & Annual Ring Graphic
 */
export const TimeCompoundingGraphic: React.FC<{
  dailyMinutes: number;
  yearlyHours: number;
}> = ({ dailyMinutes, yearlyHours }) => {
  const daysEquivalent = (yearlyHours / 24).toFixed(1);
  const ringProgress = Math.min(0.95, yearlyHours / 400);
  const radius = 38;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Calendar 30-day block visual */}
      <div className="bg-white rounded-3xl p-5 border border-[#171B4B]/10 space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold text-[#171B4B]">30-Day Calendar Footprint</p>
          <span className="font-mono tabular-nums text-xs font-bold text-[#6424D9]">
            {dailyMinutes}m/day
          </span>
        </div>
        <div className="grid grid-cols-6 gap-1.5" aria-hidden="true">
          {Array.from({ length: 30 }).map((_, idx) => (
            <motion.div
              key={idx}
              initial={{ scale: 0.7, opacity: 0.3 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: idx * 0.015 }}
              className={`h-3.5 rounded-[4px] ${
                idx < 7
                  ? 'bg-[#3978E8]'
                  : idx < 21
                  ? 'bg-[#6424D9]/80'
                  : 'bg-[#E11D89]/75'
              }`}
            />
          ))}
        </div>
        <p className="text-xs text-[#171B4B]/70 leading-snug">
          Every small daily block builds into{' '}
          <strong className="text-[#171B4B] font-mono tabular-nums">
            ~{Math.round((dailyMinutes * 30) / 60)} hours
          </strong>{' '}
          every month.
        </p>
      </div>

      {/* Circular Year Ring & Clock Visual */}
      <div className="bg-white rounded-3xl p-5 border border-[#171B4B]/10 flex items-center gap-4">
        <div className="relative w-24 h-24 shrink-0">
          <svg viewBox="0 0 96 96" className="w-full h-full -rotate-90" aria-hidden="true">
            <circle cx="48" cy="48" r={radius} fill="none" stroke="#F4F0FF" strokeWidth="8" />
            <motion.circle
              cx="48"
              cy="48"
              r={radius}
              fill="none"
              stroke="#EA580C"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset: circumference * (1 - ringProgress) }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-mono tabular-nums text-sm font-extrabold text-[#171B4B]">
              {daysEquivalent}d
            </span>
            <span className="text-[9px] text-[#171B4B]/60 font-medium">full days</span>
          </div>
        </div>
        <div>
          <p className="text-xs font-bold text-[#EA580C]">Yearly Accumulation</p>
          <p className="font-mono tabular-nums text-2xl font-extrabold text-[#171B4B] mt-0.5">
            {yearlyHours.toFixed(1).replace(/\.0$/, '')} hrs
          </p>
          <p className="text-xs text-[#171B4B]/70 mt-1 leading-snug">
            Equal to ~{daysEquivalent} non-stop 24-hour days a year.
          </p>
        </div>
      </div>
    </div>
  );
};

/**
 * Section 4: Introducing WYL split illustration
 */
export const AboutBridgeIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 460 360"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Illustration of WYL turning scattered app minutes into clear awareness"
  >
    <rect x="24" y="24" width="412" height="312" rx="32" fill="#F4F0FF" />
    <motion.circle
      cx="360"
      cy="94"
      r="54"
      fill="#EAF6FF"
      animate={{ scale: [1, 1.06, 1] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    />

    {[
      { y: 64, color: '#6424D9', w: 48, delay: 0 },
      { y: 140, color: '#F59E0B', w: 44, delay: 0.4 },
      { y: 216, color: '#3978E8', w: 50, delay: 0.8 },
    ].map((tile, idx) => (
      <motion.g
        key={idx}
        animate={{ x: [0, 3, 0] }}
        transition={{ duration: 4, delay: tile.delay, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="56" y={tile.y} width="110" height="58" rx="14" fill="#FFFFFF" stroke="#E5E0F5" />
        <circle cx="80" cy={tile.y + 29} r="12" fill={tile.color} fillOpacity="0.18" />
        <rect x="100" y={tile.y + 20} width={tile.w} height="7" rx="3.5" fill="#171B4B" fillOpacity="0.78" />
        <rect x="100" y={tile.y + 33} width="32" height="6" rx="3" fill="#171B4B" fillOpacity="0.25" />
      </motion.g>
    ))}

    <path d="M166 93C205 93 205 170 244 170" stroke="#6424D9" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M166 169H244" stroke="#3978E8" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M166 245C205 245 205 170 244 170" stroke="#6424D9" strokeWidth="2.5" strokeLinecap="round" />

    <rect x="244" y="76" width="160" height="208" rx="24" fill="#171B4B" />
    <rect x="260" y="92" width="128" height="4" rx="2" fill="url(#about-strip)" />
    <defs>
      <linearGradient id="about-strip" x1="260" y1="92" x2="388" y2="92" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3978E8" />
        <stop offset="50%" stopColor="#E11D89" />
        <stop offset="100%" stopColor="#FF7A00" />
      </linearGradient>
    </defs>
    <text x="262" y="122" fill="#A5B4FC" fontSize="10" fontWeight="600" fontFamily="DM Sans, sans-serif">
      CLEAR AWARENESS
    </text>
    <text x="262" y="154" fill="#FFFFFF" fontSize="24" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
      +3h 30m
    </text>
    <text x="262" y="174" fill="#6EE7B7" fontSize="12" fontWeight="600" fontFamily="DM Sans, sans-serif">
      Reclaimed this week
    </text>

    <rect x="262" y="202" width="124" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.14" />
    <motion.rect
      x="262"
      y="202"
      height="8"
      rx="4"
      fill="#10B981"
      initial={{ width: 20 }}
      whileInView={{ width: 92 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    />
    <rect x="262" y="222" width="124" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.14" />
    <motion.rect
      x="262"
      y="222"
      height="8"
      rx="4"
      fill="#F59E0B"
      initial={{ width: 20 }}
      whileInView={{ width: 68 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
    />
    <rect x="262" y="248" width="124" height="18" rx="9" fill="#6424D9" />
    <text x="324" y="260" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
      Guilt-free progress
    </text>
  </svg>
);

/**
 * Section 9: 6 Rich Editorial Vector Illustrations
 */
export const BenefitSpotIllustration: React.FC<{
  kind: 'learning' | 'reading' | 'exercise' | 'family' | 'hobbies' | 'development';
}> = ({ kind }) => {
  if (kind === 'learning') {
    return (
      <svg viewBox="0 0 180 108" className="w-full h-24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="172" height="100" rx="20" fill="#EAF6FF" />
        <circle cx="144" cy="30" r="18" fill="#FFFFFF" fillOpacity="0.7" />
        <rect x="34" y="54" width="66" height="32" rx="8" fill="#FFFFFF" stroke="#3978E8" strokeWidth="2" />
        <line x1="44" y1="65" x2="88" y2="65" stroke="#3978E8" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="44" y1="74" x2="74" y2="74" stroke="#171B4B" strokeOpacity="0.25" strokeWidth="2.5" strokeLinecap="round" />
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M114 26L144 40L114 54L84 40L114 26Z" fill="#6424D9" />
          <path d="M96 46V60C96 63.5 104 68 114 68C124 68 132 63.5 132 60V46" stroke="#171B4B" strokeWidth="2.4" strokeLinecap="round" />
        </motion.g>
      </svg>
    );
  }

  if (kind === 'reading') {
    return (
      <svg viewBox="0 0 180 108" className="w-full h-24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="172" height="100" rx="20" fill="#FEF3C7" fillOpacity="0.7" />
        <circle cx="42" cy="30" r="14" fill="#F59E0B" fillOpacity="0.22" />
        <path
          d="M44 30C62 27 78 31 90 38C102 31 118 27 136 30V78C118 75 102 78 90 85C78 78 62 75 44 78V30Z"
          fill="#FFFFFF"
          stroke="#B45309"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <line x1="90" y1="38" x2="90" y2="84" stroke="#B45309" strokeWidth="2" />
        <motion.line
          x1="54"
          y1="46"
          x2="78"
          y2="46"
          stroke="#F59E0B"
          strokeWidth="2.5"
          strokeLinecap="round"
          animate={{ opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 2.8, repeat: Infinity }}
        />
        <line x1="54" y1="56" x2="74" y2="56" stroke="#171B4B" strokeOpacity="0.25" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="102" y1="46" x2="124" y2="46" stroke="#171B4B" strokeOpacity="0.25" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="102" y1="56" x2="120" y2="56" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'exercise') {
    return (
      <svg viewBox="0 0 180 108" className="w-full h-24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="172" height="100" rx="20" fill="#ECFDF5" />
        <circle cx="136" cy="34" r="20" fill="#D1FAE5" />
        <rect x="28" y="28" width="124" height="52" rx="14" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="1.5" />
        <motion.path
          d="M38 56H62L74 38L88 70L100 48L110 56H142"
          stroke="#059669"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ pathLength: [0.5, 1, 0.5] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    );
  }

  if (kind === 'family') {
    return (
      <svg viewBox="0 0 180 108" className="w-full h-24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="172" height="100" rx="20" fill="#F4F0FF" />
        <circle cx="90" cy="54" r="36" fill="#FFFFFF" />
        <circle cx="70" cy="43" r="9.5" fill="#6424D9" />
        <circle cx="110" cy="43" r="9.5" fill="#3978E8" />
        <motion.circle
          cx="90"
          cy="52"
          r="7"
          fill="#F59E0B"
          animate={{ y: [0, -2.5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <path d="M54 76C54 64 62 58 70 58C78 58 86 64 86 76" stroke="#6424D9" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M94 76C94 64 102 58 110 58C118 58 126 64 126 76" stroke="#3978E8" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (kind === 'hobbies') {
    return (
      <svg viewBox="0 0 180 108" className="w-full h-24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="172" height="100" rx="20" fill="#EAF6FF" />
        <circle cx="90" cy="54" r="28" fill="#FFFFFF" stroke="#3978E8" strokeWidth="2.2" />
        <circle cx="79" cy="46" r="4.5" fill="#6424D9" />
        <circle cx="99" cy="45" r="4.5" fill="#F59E0B" />
        <circle cx="100" cy="63" r="4.5" fill="#10B981" />
        <motion.circle
          cx="78"
          cy="62"
          r="4.5"
          fill="#E11D89"
          animate={{ scale: [1, 1.28, 1] }}
          transition={{ duration: 2.6, repeat: Infinity }}
        />
        <path d="M126 28L142 44" stroke="#171B4B" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 108" className="w-full h-24" fill="none" aria-hidden="true">
      <rect x="4" y="4" width="172" height="100" rx="20" fill="#F4F0FF" />
      <rect x="48" y="64" width="18" height="20" rx="4" fill="#3978E8" fillOpacity="0.45" />
      <rect x="80" y="48" width="18" height="36" rx="4" fill="#6424D9" fillOpacity="0.78" />
      <motion.rect
        x="112"
        y="28"
        width="18"
        height="56"
        rx="4"
        fill="#10B981"
        animate={{ y: [32, 26, 32] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <path d="M44 42L84 26L122 18" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="4 4" />
    </svg>
  );
};

/**
 * Section 10: Privacy Vault Illustration
 */
export const PrivacyShieldIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 420 340"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Illustration of encrypted on-device storage with cloud sync turned off"
  >
    <motion.circle
      cx="210"
      cy="170"
      r="142"
      fill="#EAF6FF"
      animate={{ scale: [1, 1.025, 1] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    />
    <circle cx="210" cy="170" r="102" fill="#FFFFFF" stroke="#DCEAF7" strokeWidth="1.5" />

    <rect x="150" y="68" width="120" height="204" rx="22" fill="#171B4B" />
    <rect x="158" y="78" width="104" height="184" rx="16" fill="#F4F0FF" />
    <rect x="192" y="84" width="36" height="4" rx="2" fill="#171B4B" fillOpacity="0.2" />

    <motion.g
      animate={{ scale: [1, 1.03, 1] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      style={{ originX: '210px', originY: '158px' }}
    >
      <path
        d="M210 112L242 125V152C242 174.5 228.4 194.2 210 202C191.6 194.2 178 174.5 178 152V125L210 112Z"
        fill="#6424D9"
      />
      <rect x="199" y="150" width="22" height="18" rx="4" fill="#FFFFFF" />
      <path
        d="M204 150V144C204 140.7 206.7 138 210 138C213.3 138 216 140.7 216 144V150"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="210" cy="159" r="2.2" fill="#6424D9" />
    </motion.g>

    <rect x="174" y="218" width="72" height="24" rx="8" fill="#D1FAE5" />
    <text x="210" y="234" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="700" fontFamily="DM Sans, sans-serif">
      Encrypted Local
    </text>

    <g transform="translate(292, 92)">
      <rect x="0" y="0" width="84" height="46" rx="14" fill="#FFFFFF" stroke="#E2E8F0" />
      <path
        d="M26 28H50C53.3 28 56 25.3 56 22C56 18.9 53.6 16.3 50.6 16.0C49.6 12.6 46.5 10 42.8 10C38.6 10 35.1 13.1 34.6 17.2C31.7 17.5 29.5 19.9 29.5 22.8"
        stroke="#94A3B8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M22 33L58 11" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  </svg>
);
