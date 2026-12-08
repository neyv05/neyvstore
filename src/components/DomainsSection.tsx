import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DOMAINS } from '../data/content.ts';
import { IMAGES } from '../data/images.ts';
import { Reveal } from './Reveal.tsx';

const DOMAIN_IMAGES: Record<string, string> = {
  informatique: IMAGES.itSupport,
  reseaux: IMAGES.networkRack,
  securite: IMAGES.surveillance,
  digital: IMAGES.developerTeam,
};

export const DomainsSection: React.FC = () => {
  return (
    <section id="expertises" className="relative overflow-hidden bg-cream pt-6 pb-16 lg:pt-8 lg:pb-24">
      <div
        className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-brand/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-deep">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              Nos domaines d'intervention
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] text-ink sm:text-4xl lg:text-[2.9rem]">
              Quatre expertises, une seule équipe.
            </h2>
          </Reveal>
          <Reveal delay={100} className="max-w-sm">
            <p className="text-[14px] leading-relaxed text-muted">
              Informatique, réseau, sécurité électronique et digitalisation : nous couvrons l'ensemble
              de votre infrastructure, sans multiplier les interlocuteurs.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DOMAINS.map((domain, index) => (
            <Reveal key={domain.id} delay={index * 80}>
              <a
                href="#offres"
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_12px_30px_-24px_rgba(8,25,42,0.15)] transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-brand-deep/40 hover:shadow-[0_24px_50px_-20px_rgba(232,114,42,0.22)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={DOMAIN_IMAGES[domain.id]}
                    alt={`${domain.title} — ${domain.summary}`}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-ink/50 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-white backdrop-blur">
                    {domain.num}
                  </span>
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition-all group-hover:border-brand-deep group-hover:bg-brand-deep">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-semibold text-ink">{domain.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-snug text-muted">{domain.summary}</p>
                  <p className="mt-3 max-h-0 overflow-hidden text-[12px] leading-snug text-muted/80 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                    {domain.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[11.5px] font-semibold text-brand-deep opacity-70 transition-all duration-300 group-hover:opacity-100 group-hover:gap-2.5">
                    En savoir plus <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-line bg-white px-6 py-6 shadow-[0_12px_30px_-24px_rgba(8,25,42,0.15)] sm:flex-row sm:items-center lg:px-8">
            <p className="max-w-2xl text-[13.5px] leading-relaxed text-muted">
              <span className="font-semibold text-ink">Un projet qui touche plusieurs domaines ?</span>{' '}
              Câblage, Wi-Fi, caméras et site web peuvent être conçus ensemble, dans une même logique
              technique.
            </p>
            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-deep px-5 py-3 text-[12.5px] font-semibold text-white transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-brand-deeper"
            >
              En parler avec nous
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
