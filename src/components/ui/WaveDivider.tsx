import React from 'react';

interface WaveDividerProps {
  /** Couleur de l'onde via text-* (currentColor). */
  className?: string;
  /** Retourne l'onde (utile en haut d'une section). */
  flip?: boolean;
}

/**
 * Séparateur ondulé SVG pleine largeur.
 * Le remplissage suit currentColor : `text-white`, `text-ink`, `text-cream`…
 */
export const WaveDivider: React.FC<WaveDividerProps> = ({ className = '', flip = false }) => (
  <div
    className={`pointer-events-none w-full ${flip ? 'rotate-180' : ''} ${className}`}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className="block h-[46px] w-full sm:h-[64px] lg:h-[86px]"
    >
      <path
        d="M0,44 C170,88 350,8 540,24 C730,40 900,86 1080,68 C1240,52 1350,18 1440,32 L1440,90 L0,90 Z"
        fill="currentColor"
      />
    </svg>
  </div>
);
