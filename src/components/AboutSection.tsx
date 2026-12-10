import React from 'react';
import { ArrowUpRight, CheckCircle2, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO, WHATSAPP_MESSAGES, WHY_US, getWhatsAppLink } from '../data/content.ts';
import { IMAGES } from '../data/images.ts';
import { Reveal } from './Reveal.tsx';

export const AboutSection: React.FC = () => {
  return (
    <section id="a-propos" className="section-pad relative overflow-hidden bg-white">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Composition photographique organique */}
        <Reveal className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <svg
            viewBox="0 0 500 420"
            className="absolute -left-8 -top-6 h-[105%] w-[105%] text-brand-soft"
            aria-hidden="true"
          >
            <path
              d="M287,18 C356,12 438,52 466,124 C494,196 470,282 412,333 C354,384 260,404 184,377 C108,350 50,282 44,204 C38,126 94,62 160,36 C205,18 240,22 287,18 Z"
              fill="currentColor"
            />
          </svg>
          <div className="dot-grid-dark absolute -bottom-6 right-4 h-28 w-40 rounded opacity-30" aria-hidden="true" />

          <div className="relative overflow-hidden rounded-[2rem] border-[6px] border-white shadow-soft">
            <img
              src={IMAGES.modernOffice}
              alt="Locaux professionnels équipés et sécurisés par NeyvStore"
              className="aspect-[4/5] w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="absolute -bottom-8 right-0 w-[46%] overflow-hidden rounded-[1.5rem] border-[6px] border-white shadow-soft sm:right-6">
            <img
              src={IMAGES.itSupport}
              alt="Technicien NeyvStore en intervention sur du matériel informatique"
              className="aspect-square w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="absolute -top-5 right-6 inline-flex items-center gap-2.5 rounded-2xl bg-ink px-5 py-3.5 text-white shadow-soft animate-floaty">
            <MapPin className="h-5 w-5 text-brand" aria-hidden="true" />
            <div>
              <p className="font-display text-[13px] font-bold leading-none">Dakar</p>
              <p className="mt-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-white/55">
                &amp; environs
              </p>
            </div>
          </div>
        </Reveal>

        {/* Contenu */}
        <Reveal delay={100}>
          <span className="eyebrow">Qui sommes-nous ?</span>
          <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.15] text-ink sm:text-4xl lg:text-[2.6rem]">
            Votre partenaire pour des solutions technologiques fiables.
          </h2>
          <p className="mt-5 text-[14.5px] leading-relaxed text-muted">
            NeyvStore est votre expert en solutions électroniques et réseaux à Dakar, du diagnostic
            à la maintenance. Nous réunissons l'informatique, les infrastructures réseau et la
            sécurité électronique sous un même toit, avec une approche simple : comprendre votre
            environnement avant de proposer quoi que ce soit.
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {WHY_US.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[12.5px] leading-snug text-ink/75">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-line pt-7">
            <a
              href="#services"
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-ink px-6 text-[12.5px] font-bold uppercase tracking-[0.04em] text-white transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-navy"
            >
              En savoir plus
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="group flex items-center gap-3 text-ink transition-colors hover:text-brand-deep"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-soft text-brand-deep transition-all duration-300 group-hover:scale-105 group-hover:bg-brand group-hover:text-ink">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[9.5px] font-bold uppercase tracking-[0.14em] text-muted">
                  Appelez-nous
                </span>
                <span className="font-mono text-[13px] font-bold tabular-nums">{COMPANY_INFO.phone}</span>
              </span>
            </a>

            <a
              href={getWhatsAppLink(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] font-semibold text-brand-deep underline-offset-4 transition-colors hover:text-brand hover:underline"
            >
              Ou sur WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
