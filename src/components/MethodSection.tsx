import React from 'react';
import { LifeBuoy, PenTool, Search, Settings, Wrench } from 'lucide-react';
import { PROCESS_STEPS } from '../data/content.ts';
import { Reveal } from './Reveal.tsx';
import { SectionHeading } from './ui/SectionHeading.tsx';

// Une icône par étape : Comprendre, Concevoir, Installer, Configurer, Maintenir.
const STEP_ICONS = [Search, PenTool, Wrench, Settings, LifeBuoy];

export const MethodSection: React.FC = () => {
  return (
    <section id="methode" className="section-pad relative overflow-hidden bg-white">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Notre méthode"
            title="Une approche structurée, de l'analyse à la réalisation."
            description="Cinq étapes, un seul objectif : une installation qui fonctionne et qui dure."
          />
        </Reveal>

        <div className="relative mt-10">
          {/* Ligne horizontale desktop */}
          <div
            className="absolute left-[10%] right-[10%] top-8 hidden border-t-2 border-dashed border-brand/40 lg:block"
            aria-hidden="true"
          />
          {/* Timeline verticale mobile */}
          <div
            className="absolute bottom-8 left-8 top-8 w-px border-l-2 border-dashed border-brand/30 sm:hidden"
            aria-hidden="true"
          />

          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = STEP_ICONS[index % STEP_ICONS.length];
              return (
                <Reveal key={step.step} delay={index * 100}>
                  <li className="relative flex gap-5 sm:flex-col sm:items-center sm:gap-0 sm:text-center">
                    <div className="relative z-10 grid h-16 w-16 shrink-0 place-items-center rounded-full border border-line bg-white text-brand shadow-card transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-brand hover:bg-brand hover:text-ink">
                      <Icon className="h-7 w-7" aria-hidden="true" />
                      <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-ink font-mono text-[10px] font-bold text-brand">
                        {step.step}
                      </span>
                    </div>
                    <div className="sm:mt-5">
                      <h3 className="font-display text-[17px] font-bold text-ink">{step.title}</h3>
                      <p className="mt-2 max-w-[17rem] text-[12.5px] leading-relaxed text-muted sm:mx-auto">
                        {step.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};
