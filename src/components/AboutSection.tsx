import React from 'react';
import { ArrowUpRight, Building2 } from 'lucide-react';
import { COMPANY_INFO, WHY_US, WHATSAPP_MESSAGES, getWhatsAppLink } from '../data/content.ts';
import { IMAGES } from '../data/images.ts';
import { Reveal } from './Reveal.tsx';

export const AboutSection: React.FC = () => {
  return (
    <section id="a-propos" className="relative overflow-hidden bg-cream pt-6 pb-16 lg:pt-8 lg:pb-24">
      <div
        className="pointer-events-none absolute right-0 top-24 h-72 w-72 rounded-full bg-brand/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Composition visuelle */}
          <Reveal className="relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="surface-3d overflow-hidden rounded-[2rem] border border-white/70 bg-white p-2 shadow-[0_30px_70px_-40px_rgba(8,25,42,0.5)]">
                <img
                  src={IMAGES.modernOffice}
                  alt="Locaux professionnels modernes équipés et sécurisés par NeyvStore"
                  className="aspect-[5/6] w-full rounded-[1.5rem] object-cover"
                  loading="lazy"
                />
              </div>

              <div className="absolute -left-3 top-6 rounded-2xl bg-brand-deep px-4 py-3 text-white shadow-lg sm:-left-6">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white">Un seul</p>
                <p className="font-display text-lg font-semibold leading-none">partenaire</p>
              </div>

              <div className="absolute -bottom-7 -right-3 hidden w-48 overflow-hidden rounded-2xl border-[6px] border-cream shadow-xl sm:block lg:-right-8">
                <img
                  src={IMAGES.networkRack}
                  alt="Baie de brassage réseau câblée et organisée"
                  className="aspect-square w-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="absolute -right-2 top-10 hidden items-center gap-2 rounded-full border border-line bg-cream/95 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink shadow-md sm:flex">
                <Building2 className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                Dakar, Sénégal
              </div>
            </div>
          </Reveal>

          {/* Texte */}
          <Reveal delay={120}>
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-deep">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              Qui sommes-nous
            </div>

            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] text-ink sm:text-4xl lg:text-[2.85rem]">
              Une solution technique n'a de valeur que si elle est pensée pour votre activité.
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-muted">
              <p>
                <strong className="font-semibold text-ink">NEYVSTORE</strong> est spécialisé dans les
                solutions informatiques, les réseaux et la sécurité électronique à Dakar. Nous aidons
                les entreprises, commerces et institutions sénégalaises à garder une informatique qui
                fonctionne, un réseau qui tient la charge et des locaux surveillés — sans avoir à gérer
                plusieurs prestataires en parallèle.
              </p>
              <p>
                Notre conviction est simple : une solution technique n'a de valeur que si elle est pensée
                pour votre activité. C'est pourquoi nous ne vendons jamais un équipement isolé. Chaque
                intervention suit le même chemin — comprendre le besoin, concevoir la bonne solution,
                l'installer, la configurer, puis la maintenir dans la durée.
              </p>
            </div>

            <div className="mt-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/70">
                Pourquoi les entreprises nous choisissent
              </p>
              <ul className="mt-4 space-y-3.5">
                {WHY_US.map((reason) => (
                  <li key={reason} className="flex gap-3 text-[13.5px] leading-relaxed text-ink/80">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
              <a
                href={getWhatsAppLink(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-brand"
              >
                Parlons de votre situation
                <ArrowUpRight className="h-4 w-4 text-brand transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <span className="text-[11.5px] text-muted">
                {COMPANY_INFO.zone} · Réponse directe
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
