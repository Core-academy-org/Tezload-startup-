import React from 'react';

interface TezloadLogoProps {
  variant?: 'full' | 'icon' | 'app-icon' | 'badge' | 'horizontal';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  theme?: 'dark' | 'light' | 'auto';
  showSlogan?: boolean;
  className?: string;
}

export const TezloadHorseIcon: React.FC<{ size?: number; className?: string }> = ({ size = 48, className = '' }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 120 120" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Dynamic Orange Speed Curve / Fast 'T-C' sweeping arc */}
      <path 
        d="M 68 12 C 34 12 14 36 14 62 C 14 88 34 108 68 108 C 84 108 98 100 106 90 L 92 78 C 86 86 78 92 68 92 C 46 92 32 76 32 60 C 32 44 46 28 68 28 C 78 28 86 33 92 40 L 106 28 C 98 18 84 12 68 12 Z" 
        fill="#FF6B00" 
      />
      {/* Speed Horizontal Lines on Left */}
      <rect x="2" y="32" width="28" height="5" rx="2.5" fill="#FF6B00" />
      <rect x="6" y="44" width="26" height="5" rx="2.5" fill="#0E1726" />
      <rect x="0" y="56" width="34" height="5" rx="2.5" fill="#FF6B00" />
      <rect x="8" y="68" width="22" height="5" rx="2.5" fill="#0E1726" />

      {/* Charging Aerodynamic Horse Silhouette facing right */}
      <g transform="translate(18, 16)">
        {/* Horse Head & Mane */}
        <path 
          d="M 28 32 C 35 24 45 16 56 12 C 60 10 65 14 63 18 C 61 22 58 26 62 26 C 68 26 76 18 82 22 C 86 24 88 28 84 32 C 80 36 74 38 78 44 C 82 50 88 48 92 52 C 96 56 94 62 88 64 C 82 66 74 62 70 66 C 66 70 68 76 64 78 C 58 80 50 72 44 76 C 36 82 42 90 38 92 C 34 94 28 88 24 82 C 18 72 12 60 10 48 C 8 36 18 36 28 32 Z" 
          fill="#0E1726" 
        />
        {/* Horse Muzzle & Eye Accent */}
        <path 
          d="M 72 38 C 74 36 78 36 80 40 C 82 44 76 46 72 42 Z" 
          fill="#FFFFFF" 
        />
        {/* Aerodynamic Speed Slashes across horse body */}
        <path 
          d="M 8 46 L 46 36 L 42 42 L 6 52 Z" 
          fill="#FFFFFF" 
          opacity="0.95"
        />
        <path 
          d="M 12 60 L 52 50 L 48 56 L 10 66 Z" 
          fill="#FFFFFF" 
          opacity="0.95"
        />
      </g>
    </svg>
  );
};

export const TezloadLogo: React.FC<TezloadLogoProps> = ({
  variant = 'full',
  size = 'md',
  theme = 'auto',
  showSlogan = false,
  className = '',
}) => {
  const isLight = theme === 'light';

  // Size configurations
  const sizeConfig = {
    sm: { iconSize: 32, textClass: 'text-lg', cargoClass: 'text-[9px]', sloganClass: 'text-[8px]' },
    md: { iconSize: 44, textClass: 'text-2xl', cargoClass: 'text-[11px]', sloganClass: 'text-[10px]' },
    lg: { iconSize: 64, textClass: 'text-3xl', cargoClass: 'text-xs', sloganClass: 'text-xs' },
    xl: { iconSize: 84, textClass: 'text-4xl sm:text-5xl', cargoClass: 'text-sm sm:text-base', sloganClass: 'text-xs sm:text-sm' },
    hero: { iconSize: 110, textClass: 'text-5xl sm:text-6xl', cargoClass: 'text-base sm:text-lg', sloganClass: 'text-sm sm:text-base' },
  }[size];

  if (variant === 'icon') {
    return <TezloadHorseIcon size={sizeConfig.iconSize} className={className} />;
  }

  if (variant === 'app-icon') {
    return (
      <div className={`bg-[#0B132B] rounded-2xl p-3 border-2 border-white/20 shadow-xl flex flex-col items-center justify-center select-none ${className}`}>
        <TezloadHorseIcon size={size === 'hero' ? 80 : size === 'xl' ? 64 : 48} />
        <div className="mt-1 text-center font-black tracking-tighter">
          <span className="text-white text-sm sm:text-base font-extrabold uppercase italic tracking-wider block">
            TEZLOAD
          </span>
          <span className="text-[#FF6B00] text-[9px] font-bold tracking-[0.25em] uppercase block">
            - CARGO -
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div className={`flex items-center gap-3 select-none ${className}`}>
        <TezloadHorseIcon size={sizeConfig.iconSize} />
        <div className="flex flex-col">
          <span className={`font-black uppercase italic tracking-tight leading-none ${sizeConfig.textClass} ${isLight ? 'text-white' : 'text-[#0E1726]'}`}>
            TEZLOAD
          </span>
          <span className={`font-bold tracking-[0.3em] uppercase text-[#FF6B00] leading-tight ${sizeConfig.cargoClass}`}>
            - C A R G O -
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center text-center select-none ${className}`}>
      {/* Centered Speed Horse Icon */}
      <TezloadHorseIcon size={sizeConfig.iconSize} />

      {/* TEZLOAD Bold Italic Geometric Wordmark */}
      <div className="mt-2 flex flex-col items-center">
        <h1 className={`font-black uppercase italic tracking-tighter leading-none ${sizeConfig.textClass} ${isLight ? 'text-white' : 'text-[#0E1726]'}`}>
          TEZLOAD
        </h1>
        
        {/* - C A R G O - Subtitle in Vibrant Orange */}
        <div className={`mt-1 font-extrabold tracking-[0.35em] uppercase text-[#FF6B00] ${sizeConfig.cargoClass}`}>
          — C A R G O —
        </div>

        {/* Slogan */}
        {showSlogan && (
          <p className={`mt-2 font-medium tracking-wider uppercase opacity-80 ${sizeConfig.sloganClass} ${isLight ? 'text-slate-200' : 'text-slate-700'}`}>
            YUKINGIZ, BIR DAQIQADA YO‘LDA
          </p>
        )}
      </div>
    </div>
  );
};
