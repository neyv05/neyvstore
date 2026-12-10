import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

/** Titre de section du design system : eyebrow orange + h2 Manrope + chapeau. */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
  className = '',
}) => (
  <div
    className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : 'text-left'} ${className}`}
  >
    <span className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{eyebrow}</span>
    <h2
      className={`mt-4 font-display text-3xl font-extrabold leading-[1.15] sm:text-4xl lg:text-[2.6rem] ${
        light ? 'text-white' : 'text-ink'
      }`}
    >
      {title}
    </h2>
    {description && (
      <p
        className={`mt-5 text-[14.5px] leading-relaxed ${
          light ? 'text-white/65' : 'text-muted'
        }`}
      >
        {description}
      </p>
    )}
  </div>
);
