import React from 'react';
import { ArrowUpRight, MessageSquare, Phone, Mail, MapPin } from 'lucide-react';
import { COMPANY_INFO, WHATSAPP_MESSAGES, getWhatsAppLink } from '../data/content.ts';
import { Reveal } from './Reveal.tsx';

/**
 * Bande de conversion finale — mise en page "split" : panneau sombre à gauche
 * (message + CTA principal), panneau clair à droite (coordonnées directes).
 * Inspire le rythme bas de la référence, en conservant la palette NEYVSTORE.
 */
export const FinalCta: React.FC = () => {
  return (
    <section
      aria-label="Passer à l'action"
      className="relative overflow-hidden"
    >
      <div className="grid lg:grid-cols-2">
        {/* Panneau sombre — message & CTA principal */}
        <Reveal className="relative overflow-hidden bg-[#071523] px-6 py-16 text-white sm:px-10 lg:px-14 lg:py-24">
          <div
            className="pointer-events-none absolute inset-0 grid-lines-dark opacity-30 [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_75%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-brand/15 blur-[110px]"
            aria-hidden="true"
          />

          <div className="relative max-w-xl">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-white/70 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-brand shadow-[0_0_0_4px_rgba(232,114,42,0.16)]" aria-hidden="true" />
              Dakar &amp; environs · Réponse sous 2h ouvrées
            </span>

            <h2 className="mt-6 font-display text-3xl font-semibold leading-[1.1] text-white sm:text-4xl lg:text-[2.6rem]">
              Votre projet mérite une infrastructure fiable.
              <span className="block text-white/45">On s'en occupe, de A à Z.</span>
            </h2>

            <p className="mt-5 max-w-lg text-[14.5px] leading-relaxed text-white/60">
              Décrivez-nous votre besoin en un message — nous revenons vers vous avec un diagnostic
              et un devis clair, sans engagement.
            </p>

            <a
              href={getWhatsAppLink(WHATSAPP_MESSAGES.diagnostic)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen group mt-9 inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-brand-deep px-7 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(180,78,18,0.7)] transition-all hover:-translate-y-0.5 hover:bg-brand-deeper focus-visible:outline-white"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Écrire sur WhatsApp
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        {/* Panneau clair — coordonnées directes */}
        <Reveal delay={120} className="relative bg-cream px-6 py-16 sm:px-10 lg:px-14 lg:py-24">
          <div className="max-w-md">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-deep">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              Nous joindre directement
            </div>
            <h3 className="mt-4 font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl">
              Un technicien répond, sans robot.
            </h3>
            <p className="mt-4 text-[14px] leading-relaxed text-muted">
              Téléphone, WhatsApp ou e-mail : choisissez le canal qui vous convient, on vous
              rappelle dans la journée.
            </p>

            <ul className="mt-8 space-y-4">
              <li>
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-brand-deep/40 hover:shadow-[0_12px_30px_-20px_rgba(232,114,42,0.25)]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-deep">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-deep">Téléphone</p>
                    <p className="mt-0.5 font-mono text-[13px] font-semibold text-ink">{COMPANY_INFO.phone}</p>
                  </div>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-deep" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-brand-deep/40 hover:shadow-[0_12px_30px_-20px_rgba(232,114,42,0.25)]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-deep">
                    <MessageSquare className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-deep">WhatsApp</p>
                    <p className="mt-0.5 font-mono text-[13px] font-semibold text-ink">wa.me/221709856600</p>
                  </div>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-deep" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-brand-deep/40 hover:shadow-[0_12px_30px_-20px_rgba(232,114,42,0.25)]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-deep">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-deep">E-mail</p>
                    <p className="mt-0.5 font-mono text-[13px] font-semibold text-ink">{COMPANY_INFO.email}</p>
                  </div>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-deep" aria-hidden="true" />
                </a>
              </li>
            </ul>

            <p className="mt-6 flex items-center gap-2 text-[11.5px] text-muted">
              <MapPin className="h-4 w-4 text-brand-deep" aria-hidden="true" />
              Zone d'intervention : {COMPANY_INFO.zone}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
