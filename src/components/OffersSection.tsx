import React from 'react';
import {
  ArrowUpRight,
  Camera,
  Check,
  Globe2,
  Headset,
  ScanSearch,
  ShieldCheck,
} from 'lucide-react';
import { SOLUTIONS, getWhatsAppLink } from '../data/content.ts';
import { Reveal } from './Reveal.tsx';

const ICONS: Record<string, React.ReactNode> = {
  diagnostic: <ScanSearch className="h-5 w-5" aria-hidden="true" />,
  care: <Headset className="h-5 w-5" aria-hidden="true" />,
  security: <Camera className="h-5 w-5" aria-hidden="true" />,
  digital: <Globe2 className="h-5 w-5" aria-hidden="true" />,
};

export const OffersSection: React.FC = () => {
  return (
    <section id="offres" className="relative bg-cream pt-6 pb-16 lg:pt-8 lg:pb-24">
      <div className="container-page">
        <Reveal className="max-w-3xl">
          <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-deep">
            <span className="h-px w-8 bg-brand" aria-hidden="true" />
            Nos services
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] text-ink sm:text-4xl lg:text-[2.9rem]">
            Quatre formules claires. Combinables selon votre situation.
          </h2>
          <p className="mt-5 text-[15px] leading-[1.75] text-muted">
            Plutôt que de multiplier les prestations, nous avons choisi de structurer notre offre
            autour de quatre formules claires. Chacune répond à un besoin précis, et toutes peuvent se
            combiner selon votre situation.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {SOLUTIONS.map((offer, index) => {
            const highlighted = offer.highlight;
            return (
              <Reveal key={offer.id} delay={index * 80}>
                <article
                  className={`surface-3d group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-7 transition-all duration-300 ease-in-out sm:p-8 ${
                    highlighted
                      ? 'border-ink bg-ink text-white shadow-[0_30px_60px_-30px_rgba(8,25,42,0.55)] hover:shadow-[0_22px_55px_-22px_rgba(232,114,42,0.45)]'
                      : 'border-line bg-white/80 text-ink hover:border-brand/50 hover:shadow-[0_20px_50px_-20px_rgba(232,114,42,0.30)]'
                  }`}
                >
                  <span
                    className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  {highlighted && (
                    <div
                      className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-brand/20 blur-3xl"
                      aria-hidden="true"
                    />
                  )}

                  <div className="relative flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl transition-all duration-300 ${
                          highlighted
                            ? 'bg-brand text-white'
                            : 'bg-brand-soft text-brand group-hover:scale-105 group-hover:bg-brand group-hover:text-white'
                        }`}
                      >
                        {ICONS[offer.id]}
                      </div>
                      <div>
                        <p
                          className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                            highlighted ? 'text-white/60' : 'text-muted'
                          }`}
                        >
                          {offer.tag}
                        </p>
                        <h3 className="mt-0.5 font-display text-[1.35rem] font-semibold leading-tight">
                          {offer.title}
                        </h3>
                      </div>
                    </div>

                    {offer.id === 'care' && (
                      <span className="hidden shrink-0 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-white/80 sm:inline-block">
                        Mensuel
                      </span>
                    )}
                    {offer.id === 'security' && (
                      <ShieldCheck className="hidden h-5 w-5 shrink-0 text-brand/60 sm:block" aria-hidden="true" />
                    )}
                  </div>

                  <p
                    className={`mt-4 text-[13.5px] leading-[1.7] ${
                      highlighted ? 'text-white/65' : 'text-muted'
                    }`}
                  >
                    {offer.description}
                  </p>

                  {offer.tiers && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {offer.tiers.map((tier) => (
                        <span
                          key={tier}
                          className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-white/85"
                        >
                          {tier}
                        </span>
                      ))}
                    </div>
                  )}

                  <ul className="mt-6 space-y-2.5">
                    {offer.scope.map((item) => (
                      <li
                        key={item}
                        className={`flex gap-2.5 text-[12.5px] leading-snug ${
                          highlighted ? 'text-white/75' : 'text-ink/75'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                            highlighted ? 'bg-brand/20 text-brand' : 'bg-brand-soft text-brand'
                          }`}
                        >
                          <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  {offer.notes && (
                    <div
                      className={`mt-5 rounded-xl border px-3.5 py-2.5 text-[11px] leading-relaxed ${
                        highlighted
                          ? 'border-white/15 bg-white/5 text-white/60'
                          : 'border-brand/20 bg-brand-soft/60 text-brand-deeper'
                      }`}
                    >
                      {offer.notes.join(' · ')}
                    </div>
                  )}

                  <div
                    className={`mt-auto flex flex-col gap-4 border-t pt-6 sm:flex-row sm:items-end sm:justify-between ${
                      highlighted ? 'border-white/15' : 'border-line'
                    }`}
                  >
                    <div>
                      <p
                        className={`text-[10px] font-semibold uppercase tracking-[0.14em] ${
                          highlighted ? 'text-white/60' : 'text-muted'
                        }`}
                      >
                        {offer.priceNote}
                      </p>
                      <p className="mt-1 font-display text-lg font-semibold leading-tight">
                        {offer.price}
                      </p>
                    </div>

                    <a
                      href={getWhatsAppLink(offer.whatsappMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group/link inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[12px] font-semibold transition-colors sm:w-auto ${
                        highlighted
                          ? 'bg-brand-deep text-white hover:bg-brand-deeper'
                          : 'border border-ink/10 bg-cream text-ink hover:border-brand-deep hover:bg-brand-deep hover:text-white'
                      }`}
                    >
                      {offer.ctaLabel}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 text-center sm:flex-row sm:text-left">
            <p className="text-[12px] text-muted">
              Tous nos tarifs sont indicatifs et s'adaptent à la configuration réelle de vos locaux.
            </p>
            <a
              href="#tarifs"
              className="group inline-flex items-center gap-2 text-[12.5px] font-semibold text-ink transition-colors hover:text-brand"
            >
              Consulter la grille tarifaire
              <ArrowUpRight className="h-4 w-4 text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
