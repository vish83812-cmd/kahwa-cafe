import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  variant?: 'emblem' | 'full' | 'inline';
  showText?: boolean;
  className?: string;
}

export const KahwaRawEmblemSVG: React.FC<{ className?: string }> = ({ className = 'w-full h-full' }) => (
  <svg
    viewBox="0 0 240 240"
    className={className}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Background Circle */}
    <circle cx="120" cy="120" r="116" fill="#2d120d" />
    <circle cx="120" cy="120" r="112" stroke="#d4af37" strokeWidth="1.5" strokeOpacity="0.4" fill="none" />

    {/* Top Oval/Capsule Badge */}
    <rect x="98" y="28" width="44" height="64" rx="22" fill="none" stroke="#d4af37" strokeWidth="2.5" />
    
    {/* Monogram inside capsule */}
    {/* Center vertical stem */}
    <line x1="120" y1="36" x2="120" y2="84" stroke="#d4af37" strokeWidth="3" strokeLinecap="round" />
    
    {/* Left diagonals */}
    <line x1="108" y1="50" x2="120" y2="42" stroke="#d4af37" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="108" y1="74" x2="120" y2="66" stroke="#d4af37" strokeWidth="2.5" strokeLinecap="round" />

    {/* Right diagonals */}
    <line x1="120" y1="42" x2="132" y2="50" stroke="#d4af37" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="120" y1="66" x2="132" y2="74" stroke="#d4af37" strokeWidth="2.5" strokeLinecap="round" />

    {/* 4 dots */}
    <circle cx="110" cy="43" r="1.8" fill="#d4af37" />
    <circle cx="130" cy="43" r="1.8" fill="#d4af37" />
    <circle cx="110" cy="68" r="1.8" fill="#d4af37" />
    <circle cx="130" cy="68" r="1.8" fill="#d4af37" />

    {/* K Λ H W Λ Text Glyphs */}
    <g stroke="#f2e6db" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {/* K */}
      <path d="M 44,118 V 154 M 44,136 L 62,118 M 44,134 L 63,154" />
      {/* Λ (A without crossbar) */}
      <path d="M 68,154 L 80,118 L 92,154" />
      {/* H */}
      <path d="M 98,118 V 154 M 118,118 V 154 M 98,136 H 118" />
      {/* W */}
      <path d="M 124,118 L 133,154 L 142,132 L 151,154 L 160,118" />
      {/* Λ (A without crossbar) */}
      <path d="M 166,154 L 178,118 L 190,154" />
    </g>

    {/* Cursive Script "Raw" */}
    <text
      x="160"
      y="182"
      fill="#d4af37"
      fontSize="38"
      fontFamily="'Great Vibes', 'Playfair Display', cursive"
      fontStyle="italic"
      textAnchor="middle"
    >
      Raw
    </text>
  </svg>
);

export const Logo: React.FC<LogoProps> = ({ 
  size = 'md', 
  variant = 'inline', 
  showText = true, 
  className = '' 
}) => {
  const sizeMap = {
    sm: { badge: 'w-10 h-10', icon: 'w-6 h-6', title: 'text-base', subtitle: 'text-xs', script: 'text-xs' },
    md: { badge: 'w-12 h-12', icon: 'w-7 h-7', title: 'text-xl', subtitle: 'text-xs', script: 'text-sm' },
    lg: { badge: 'w-16 h-16', icon: 'w-10 h-10', title: 'text-2xl', subtitle: 'text-sm', script: 'text-lg' },
    xl: { badge: 'w-24 h-24', icon: 'w-14 h-14', title: 'text-4xl', subtitle: 'text-base', script: 'text-2xl' },
    '2xl': { badge: 'w-36 h-36', icon: 'w-24 h-24', title: 'text-5xl', subtitle: 'text-lg', script: 'text-3xl' }
  };

  const currentSize = sizeMap[size];

  if (variant === 'emblem') {
    return (
      <div className={`${currentSize.badge} rounded-full overflow-hidden shadow-2xl transition-transform duration-300 hover:scale-105 border border-[#d4af37]/40 ${className}`}>
        <KahwaRawEmblemSVG />
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3.5 group cursor-pointer ${className}`}>
      {/* Emblem Badge Icon matching reference logo */}
      <div 
        className={`${currentSize.badge} rounded-full bg-[#2d120d] border border-[#d4af37]/50 p-1 flex items-center justify-center shadow-xl shadow-[#2d120d]/50 relative overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:border-[#d4af37] shrink-0`}
      >
        <KahwaRawEmblemSVG />
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <div className="flex items-baseline gap-1.5">
            {/* Stylized K Λ H W Λ text */}
            <span className={`font-serif-luxury font-bold tracking-[0.2em] text-[#f2e6db] uppercase ${currentSize.title} flex items-center`}>
              K<span className="text-[#d4af37] tracking-[0.05em]">Λ</span>HW<span className="text-[#d4af37] tracking-[0.05em]">Λ</span>
            </span>
            <span className={`font-script-raw text-[#d4af37] italic ${currentSize.script}`}>
              Raw
            </span>
          </div>
          <span className={`font-sans-clean text-[#a8988b] tracking-[0.25em] uppercase text-[9px] mt-1`}>
            Specialty Cafe & Lounge
          </span>
        </div>
      )}
    </div>
  );
};
