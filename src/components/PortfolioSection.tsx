import React from 'react';
import { ArrowUpRight, Camera } from 'lucide-react';
import { IMAGES } from '../data/images.ts';
import { Reveal } from './Reveal.tsx';
import { SectionHeading } from './ui/SectionHeading.tsx';

/**
 * Réalisations : seules des catégories d'intervention sont présentées,
 * chaque visuel est marqué comme illustration tant que la galerie réelle
 * n'est pas alimentée. Aucun chantier fictif n'est revendiqué.
 */
const INTERVENTIONS = [
  {
    category: 'Vidéosurveillance',
    title: 'Installation vidéosurveillance IP',
    description: "Caméras extérieures, NVR et accès distant sécurisé.",
    image: IMAGES.surveillance,
  },
  {
    category: 'Infrastructure réseau',
    title: 'Câblage structuré & baie réseau',
    description: 'Organisation de baie, switchs managés et Wi-Fi pro.',
    image: IMAGES.networkRack,
  },
  {
    category: 'Maintenance informatique',
    title: 'Maintenance de parc informatique',
    description: 'Diagnostic, dépannage et suivi préventif des postes.',
    image: IMAGES.laptopRepair,
  },
];

export const PortfolioSection: React.FC = () => {
  return (
    <section id="realisations" className="relative overflow-hidden bg-ink py-16 text-white lg:py-24">
      <div
        className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-brand/15 blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeading
              light
              align="left"
              eyebrow="Réalisations"
              title="Nos réalisations et interventions."
              description="Quelques exemples d'interventions types par domaine."
              className="max-w-xl"
            />
          </Reveal>
          <Reveal delay={100}>
            <a
              href="#contact"
              className="group inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/25 px-5 text-[12px] font-bold uppercase tracking-[0.05em] text-white transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-ink"
            >
              Discuter d'un projet
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INTERVENTIONS.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <a
                href="#contact"
                className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-navy shadow-[0_24px_50px_-30px_rgba(0,0,0,0.9)] transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-brand/60"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt=""
                    className="h-full w-full object-cover opacity-85 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
                    loading="lazy"
                    decoding="async"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-ink/60 px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.1em] text-white/85 backdrop-blur">
                    <Camera className="h-3 w-3 text-brand" aria-hidden="true" />
                    Visuel d'illustration
                  </span>
                  <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur transition-all duration-300 group-hover:border-transparent group-hover:bg-brand group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="relative -mt-14 p-6">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-white/55">{item.description}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-[11px] text-white/60">
          Emplacements de démonstration : la galerie sera complétée avec les chantiers réellement réalisés.
        </p>
      </div>
    </section>
  );
};
