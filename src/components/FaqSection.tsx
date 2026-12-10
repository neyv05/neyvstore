import React, { useState } from 'react';
import { ArrowUpRight, HelpCircle, MessageCircle, Phone, Plus } from 'lucide-react';
import { COMPANY_INFO, FAQ_ITEMS, WHATSAPP_MESSAGES, getWhatsAppLink } from '../data/content.ts';
import { Reveal } from './Reveal.tsx';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white pt-6 pb-12 lg:pt-8 lg:pb-16">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-deep">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              Questions fréquentes
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] text-ink sm:text-4xl">
              Les réponses avant de vous engager.
            </h2>
            <p className="mt-4 text-[14px] leading-relaxed text-muted">
              Tarifs, déroulement d'une intervention, zones couvertes et matériel : l'essentiel pour
              préparer votre projet sereinement.
            </p>

            <div className="mt-8 rounded-3xl border border-line bg-cream p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand shadow-sm">
                <HelpCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-4 font-display text-[15px] font-semibold text-ink">
                Une question sur vos locaux ou votre parc ?
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                Échangez directement avec un technicien NeyvStore, sans engagement.
              </p>
              <a
                href={getWhatsAppLink(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex items-center gap-2 text-[12px] font-semibold text-brand-deep"
              >
                Poser la question sur WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <div className="mt-4 border-t border-line pt-4">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="flex items-center gap-2 text-[12px] font-semibold text-ink transition-colors hover:text-brand"
                >
                  <Phone className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-8">
            <div className="surface-3d overflow-hidden rounded-[1.75rem] border border-line bg-white">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openIndex === index;
                return (
                  <div key={item.question} className="border-b border-line last:border-b-0">
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${index}`}
                        className="group flex w-full items-start justify-between gap-5 p-5 text-left transition-colors hover:bg-cream/50 sm:p-6"
                      >
                        <span className="flex gap-3">
                          <span className="mt-0.5 font-mono text-[10px] font-semibold text-brand-deep">
                            0{index + 1}
                          </span>
                          <span className="font-display text-[14.5px] font-semibold leading-snug text-ink sm:text-[15.5px]">
                            {item.question}
                          </span>
                        </span>
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                            isOpen
                              ? 'rotate-45 border-brand bg-brand text-white'
                              : 'border-line bg-white text-ink group-hover:border-brand group-hover:text-brand-deep'
                          }`}
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </button>
                    </h3>
                    {isOpen && (
                      <div id={`faq-panel-${index}`} className="px-5 pb-6 sm:px-6">
                        <div className="ml-0 border-l-2 border-brand/30 pl-4 sm:ml-7">
                          <p className="text-[13px] leading-[1.8] text-muted">{item.answer}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center gap-2 text-[11px] text-muted">
              <MessageCircle className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              Réponse directe par un technicien à Dakar, sans intermédiaire.
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
