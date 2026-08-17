import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'header' | 'full' | 'footer' | 'badge';
  showTagline?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  variant = 'header',
  showTagline = true,
  className = '',
  onClick,
}) => {
  // Size mappings
  const textSizeMap = {
    sm: 'text-2xl sm:text-3xl',
    md: 'text-3xl sm:text-4xl',
    lg: 'text-4xl sm:text-5xl',
    xl: 'text-5xl sm:text-6xl',
  };

  const tmSizeMap = {
    sm: 'text-[9px] -top-1 font-bold',
    md: 'text-[10px] -top-1.5 font-bold',
    lg: 'text-xs -top-2 font-bold',
    xl: 'text-sm -top-3 font-bold',
  };

  const taglineSizeMap = {
    sm: 'text-[8px] tracking-[0.25em]',
    md: 'text-[9px] tracking-[0.3em]',
    lg: 'text-[11px] tracking-[0.35em]',
    xl: 'text-[13px] tracking-[0.4em]',
  };

  return (
    <div
      onClick={onClick}
      className={`inline-flex flex-col items-center select-none ${onClick ? 'cursor-pointer group' : ''} ${className}`}
    >
      {/* Cursive Brand Name with Trademark */}
      <div className="relative inline-flex items-baseline">
        <span
          className={`font-logo font-bold logo-text-gradient leading-tight tracking-normal whitespace-nowrap transition-transform duration-300 ${onClick ? 'group-hover:scale-102' : ''} ${textSizeMap[size]}`}
          style={{
            fontFamily: "'Alex Brush', 'Great Vibes', 'Dancing Script', cursive",
            filter: 'drop-shadow(0px 1px 1px rgba(0,0,0,0.05))',
          }}
        >
          Maa Kesar
        </span>
        <sup
          className={`absolute -right-3 sm:-right-4 text-black font-sans ${tmSizeMap[size]}`}
          style={{ opacity: 0.85 }}
        >
          TM
        </sup>
      </div>

      {/* Subtitle Tagline */}
      {showTagline && variant !== 'badge' && (
        <span
          className={`font-sans font-medium uppercase text-[#5C5852] mt-0.5 text-center whitespace-nowrap ${taglineSizeMap[size]}`}
        >
          One Land. One Legacy.
        </span>
      )}
    </div>
  );
};

export default Logo;
