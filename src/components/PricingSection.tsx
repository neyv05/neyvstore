import React, { useState } from 'react';
import {
  ArrowUpRight,
  Globe2,
  Info,
  Laptop,
  MessageCircle,
  Network,
} from 'lucide-react';
import { DIGITAL_FORMULAS, PRICING_DATA, WHATSAPP_MESSAGES, getWhatsAppLink } from '../data/content.ts';
import { Reveal } from './Reveal.tsx';

const TAB_ICONS: Record<string, React.ReactNode> = {
  informatique: <Laptop className="h-3.5 w-3.5" aria-hidden="true" />,
  reseaux: <Network className="h-3.5 w-3.5" aria-hidden="true" />,
  digital: <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />,
};

export const PricingSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCategory = PRICING_DATA.categories[activeIndex];

  return (
    <section id="tarifs" className="relative bg-cream pt-6 pb-16 lg:pt-8 lg:pb-24">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-deep">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              Tarifs indicatifs
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] text-ink sm:text-4xl lg:text-[2.9rem]">
              Des bases claires, un devis adapté.
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-muted">
              Des interventions facturables à l'unité ou incluses dans un contrat Neyvstore Care.
              Choisissez une catégorie pour consulter les tarifs de référence.
            </p>
          </Reveal>

          <Reveal delay={100} className="max-w-sm">
            <div className="flex gap-3 rounded-2xl border border-line bg-white/60 p-4">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              <p className="text-[11.5px] leading-relaxed text-muted">{PRICING_DATA.disclaimer}</p>
            </div>
          </Reveal>
        </div>

        {/* Onglets */}
        <div
          className="mt-10 inline-flex flex-wrap gap-1 rounded-full border border-line bg-white/60 p-1.5"
          role="tablist"
          aria-label="Catégories tarifaires"
        >
          {PRICING_DATA.categories.map((category, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={category.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[12px] font-semibold transition-all ${
                  isActive
                    ? 'bg-ink text-white shadow-sm'
                    : 'text-ink/60 hover:bg-white hover:text-ink'
                }`}
              >
                {TAB_ICONS[category.key]}
                {category.category}
              </button>
            );
          })}
        </div>

        <Reveal delay={80}>
          <div className="surface-3d mt-5 overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-[0_30px_60px_-45px_rgba(8,25,42,0.4)]">
            <div className="border-b border-line p-6 lg:p-7">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-deep">
                    Grille de référence
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-ink sm:text-2xl">
                    {activeCategory.category}
                  </h3>
                </div>
                <span className="text-[11px] text-muted">
                  {activeCategory.items.length} prestations · Tarifs indicatifs
                </span>
              </div>
              <p className="mt-3 max-w-3xl text-[12.5px] leading-relaxed text-muted">
                {activeCategory.description}
              </p>

              {activeCategory.key === 'digital' && (
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {DIGITAL_FORMULAS.map((formula) => (
                    <div key={formula.name} className="rounded-xl border border-line bg-cream/70 p-3.5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-deep">
                        {formula.name}
                      </p>
                      <p className="mt-1 text-[11.5px] font-semibold leading-snug text-ink">
                        {formula.content}
                      </p>
                      <p className="mt-1.5 text-[10.5px] leading-snug text-muted">{formula.ideal}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Tableau desktop */}
            <div className="hidden md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-line bg-cream/60 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                    <th scope="col" className="px-6 py-3.5 font-semibold">Prestation</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Détail</th>
                    <th scope="col" className="px-6 py-3.5 text-right font-semibold">À partir de</th>
                    <th scope="col" className="w-20 px-6 py-3.5">
                      <span className="sr-only">Action</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {activeCategory.items.map((item) => (
                    <tr key={item.label} className="group transition-colors hover:bg-brand-soft/30">
                      <td className="px-6 py-4 text-[13px] font-semibold text-ink">{item.label}</td>
                      <td className="px-6 py-4 text-[12px] text-muted">{item.note}</td>
                      <td className="whitespace-nowrap px-6 py-4 text-right font-mono text-[12.5px] font-semibold tabular-nums text-ink">
                        {item.price}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <a
                          href={getWhatsAppLink(item.whatsapp)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-brand transition-colors hover:border-brand hover:bg-brand hover:text-white"
                          aria-label={`Demander un devis pour ${item.label}`}
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Cartes mobile */}
            <div className="divide-y divide-line md:hidden">
              {activeCategory.items.map((item) => (
                <div key={item.label} className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[13px] font-semibold text-ink">{item.label}</p>
                      <p className="mt-1 text-[11.5px] leading-snug text-muted">{item.note}</p>
                    </div>
                    <p className="whitespace-nowrap font-mono text-[12.5px] font-semibold tabular-nums text-ink">
                      {item.price}
                    </p>
                  </div>
                  <a
                    href={getWhatsAppLink(item.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-line px-4 py-2 text-[11.5px] font-semibold text-brand-deep"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Demander via WhatsApp
                  </a>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start justify-between gap-3 border-t border-line bg-cream/50 px-6 py-4 sm:flex-row sm:items-center lg:px-7">
              <p className="text-[11px] text-muted">
                Un besoin plus large ou une configuration spécifique ?
              </p>
              <a
                href={getWhatsAppLink(WHATSAPP_MESSAGES.visite)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-[12px] font-semibold text-ink transition-colors hover:text-brand"
              >
                Demander une visite technique
                <ArrowUpRight className="h-3.5 w-3.5 text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
