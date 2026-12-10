import React from 'react';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO, WHATSAPP_MESSAGES, getWhatsAppLink } from '../data/content.ts';

/** Bandeau CTA marine avec accents orange. */
export const FinalCta: React.FC = () => {
  return (
    <section aria-label="Demander un devis" className="relative overflow-hidden bg-ink py-14 text-white lg:py-16">
      <div
        className="pointer-events-none absolute inset-0 grid-lines-dark opacity-30 [mask-image:radial-gradient(ellipse_at_50%_50%,black,transparent_75%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/20 blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 left-1/4 h-56 w-56 rounded-full bg-navy blur-[90px]"
        aria-hidden="true"
      />

      <div className="container-page relative flex flex-col items-start gap-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-5">
          <span className="hidden h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand/15 text-brand sm:grid">
            <Phone className="h-7 w-7" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">
              Un projet informatique ou de sécurité électronique ?
            </h2>
            <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-white/60">
              Échangeons sur vos besoins et trouvons ensemble la solution adaptée.
            </p>
          </div>
        </div>

        <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
          <a
            href={getWhatsAppLink(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sheen group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-[12.5px] font-bold uppercase tracking-[0.05em] text-ink shadow-[0_14px_30px_-14px_rgba(255,107,0,0.8)] transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-brand-dark"
          >
            Demander un devis
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
          <a
            href={`tel:${COMPANY_INFO.phoneRaw}`}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-6 text-[12.5px] font-semibold text-white transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/10"
          >
            <MessageCircle className="h-4 w-4 text-brand" aria-hidden="true" />
            {COMPANY_INFO.phone}
          </a>
        </div>
      </div>
    </section>
  );
};
