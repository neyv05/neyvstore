import React from 'react';
import { ArrowUpRight, Quote } from 'lucide-react';
import { PROCESS_STEPS, WHATSAPP_MESSAGES, getWhatsAppLink } from '../data/content.ts';
import { Reveal } from './Reveal.tsx';

export const MethodSection: React.FC = () => {
  return (
    <section id="methode" className="relative overflow-hidden bg-white pt-12 pb-16 lg:pt-16 lg:pb-24">
      <div
        className="pointer-events-none absolute inset-0 grid-lines opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-deep">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              Notre méthode
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] text-ink sm:text-4xl lg:text-[2.9rem]">
              Cinq étapes, de la compréhension à la maintenance.
            </h2>
          </Reveal>
          <Reveal delay={100} className="max-w-sm">
            <p className="text-[14px] leading-relaxed text-muted">
              Nous ne vendons jamais un équipement isolé. Chaque intervention suit le même chemin,
              pour une solution cohérente et durable.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-14">
          <div className="absolute left-6 right-6 top-6 hidden h-px bg-line lg:block" aria-hidden="true" />
          <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.step} delay={index * 80}>
                <div className="group relative">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white font-mono text-[11px] font-semibold text-brand-deep shadow-sm transition-all duration-300 group-hover:border-brand-deep group-hover:bg-brand-deep group-hover:text-white">
                    {step.step}
                  </div>
                  <h3 className="mt-5 font-display text-[17px] font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-[1.7] text-muted">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={120}>
          <div className="mt-16 flex flex-col items-start justify-between gap-7 rounded-[2rem] border border-line bg-cream p-7 sm:p-9 lg:flex-row lg:items-center">
            <div className="flex max-w-3xl gap-4">
              <Quote className="mt-1 h-7 w-7 shrink-0 text-brand/50" aria-hidden="true" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-deep">
                  Notre engagement
                </p>
                <p className="mt-2 font-display text-lg font-semibold leading-snug text-ink sm:text-xl">
                  Un interlocuteur unique, une solution pensée pour votre activité, et une relation qui
                  continue bien après l'installation.
                </p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
                  Parce qu'une informatique fiable se construit dans la durée, pas en une seule
                  intervention.
                </p>
              </div>
            </div>
            <a
              href={getWhatsAppLink(WHATSAPP_MESSAGES.visite)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-brand-deep"
            >
              Planifier un échange
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
