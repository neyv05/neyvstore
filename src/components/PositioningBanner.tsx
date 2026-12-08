import React from 'react';
import { COMPANY_INFO } from '../data/content.ts';

export const PositioningBanner: React.FC = () => {
  return (
    <section className="relative bg-[#12263F] text-white py-12 border-y border-[#23426A] overflow-hidden">
      {/* Background Graphic Accent */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(90deg, #E8722A 1px, transparent 1px), linear-gradient(180deg, #E8722A 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        
        {/* Main Banner Heading */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-white font-['Archivo']">
          UN PARTENAIRE TECHNIQUE DE CONFIANCE À DAKAR
        </h2>

        {/* Core Pillars Subtext with strict typographic separators */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm sm:text-base font-semibold text-[#D1D9E0] tracking-wide">
          {COMPANY_INFO.pillars.map((pillar, idx) => (
            <React.Fragment key={pillar}>
              <span className="text-white hover:text-[#E8722A] transition-colors">
                {pillar}
              </span>
              {idx < COMPANY_INFO.pillars.length - 1 && (
                <span className="text-[#E8722A] text-lg select-none" aria-hidden="true">
                  •
                </span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Quiet Subtext Context */}
        <p className="mt-3 text-xs sm:text-sm text-[#94A3B8] max-w-2xl mx-auto font-normal">
          Pour les entreprises, commerces, écoles et résidences privées à Dakar et environs.
        </p>

      </div>
    </section>
  );
};
