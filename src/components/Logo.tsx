import React from 'react';

interface LogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  standalone?: boolean;
  className?: string;
}

/**
 * Logo officiel NeyvStore — hexagone réseau « N ».
 */
export const Logo: React.FC<LogoProps> = ({
  variant = 'dark',
  size = 'md',
  standalone = false,
  className = '',
}) => {
  const isLight = variant === 'light';

  const heights = {
    sm: 'h-8',
    md: 'h-10',
    lg: 'h-12',
    xl: 'h-16',
  };

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${heights[size]} ${className}`}>
      <svg
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="aspect-square h-full w-auto shrink-0"
        role="img"
        aria-label="Logo NeyvStore"
      >
        <polygon
          points="256,16 476,143 476,369 256,496 36,369 36,143"
          fill="#0A192F"
          stroke="#FF6B00"
          strokeWidth="26"
          strokeLinejoin="round"
        />
        <line x1="154" y1="172" x2="154" y2="356" stroke="#FF6B00" strokeWidth="16" strokeLinecap="round" />
        <line x1="154" y1="172" x2="358" y2="356" stroke="#FF6B00" strokeWidth="16" strokeLinecap="round" />
        <line x1="358" y1="172" x2="358" y2="356" stroke="#FF6B00" strokeWidth="16" strokeLinecap="round" />
        <circle cx="256" cy="264" r="15" fill="#FF6B00" />
        <circle cx="154" cy="172" r="27" fill="#FFFFFF" stroke="#FF6B00" strokeWidth="9" />
        <circle cx="154" cy="356" r="27" fill="#FFFFFF" stroke="#FF6B00" strokeWidth="9" />
        <circle cx="358" cy="172" r="27" fill="#FFFFFF" stroke="#FF6B00" strokeWidth="9" />
        <circle cx="358" cy="356" r="27" fill="#FFFFFF" stroke="#FF6B00" strokeWidth="9" />
      </svg>

      {!standalone && (
        <span
          className={`font-display text-[1.35rem] font-bold tracking-[-0.04em] leading-none sm:text-[1.5rem] ${
            isLight ? 'text-white' : 'text-ink'
          }`}
        >
          NEYV<span className={isLight ? 'text-brand' : 'text-brand-deep'}>STORE</span>
        </span>
      )}
    </div>
  );
};
