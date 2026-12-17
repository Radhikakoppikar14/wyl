import React from 'react';

interface WylLogoProps {
  showSubtext?: boolean;
  size?: 'sm' | 'md' | 'lg';
  inverted?: boolean;
}

export const WylMark: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="wyl-brand-grad" x1="4" y1="8" x2="60" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#00A3FF" />
        <stop offset="38%" stopColor="#6424D9" />
        <stop offset="72%" stopColor="#E11D89" />
        <stop offset="100%" stopColor="#FF7A00" />
      </linearGradient>
      <linearGradient id="wyl-leg-grad" x1="30" y1="12" x2="58" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#E11D89" />
        <stop offset="55%" stopColor="#FF4D4D" />
        <stop offset="100%" stopColor="#FF9800" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="60" height="60" rx="16" fill="#F4F0FF" />
    {/* W left & middle strokes */}
    <path
      d="M11 18L19.5 46L27 25.5L34.5 46L41.5 22"
      stroke="url(#wyl-brand-grad)"
      strokeWidth="5.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* L & Y merged golden-magenta stroke */}
    <path
      d="M42.5 18L36 46H53"
      stroke="url(#wyl-leg-grad)"
      strokeWidth="5.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const WylLogo: React.FC<WylLogoProps> = ({ size = 'md', inverted = false }) => {
  const h = size === 'sm' ? 'h-8 sm:h-9' : size === 'lg' ? 'h-14 sm:h-16' : 'h-9 sm:h-11';
  return (
    <span className={`inline-flex items-center shrink-0 ${inverted ? 'bg-white rounded-xl p-1.5' : ''}`}>
      <img src="/wyl-logo.png" alt="WYL – What You Lost" className={`${h} w-auto`} />
    </span>
  );
};