import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  Globe2,
  HardDrive,
  Network,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {
  ARCHITECTURE_CHAIN,
  SECURITY_OFFERINGS,
  SECURITY_QUESTIONS,
  WHATSAPP_MESSAGES,
  getWhatsAppLink,
} from '../data/content.ts';
import { IMAGES } from '../data/images.ts';
import { Reveal } from './Reveal.tsx';

const CHAIN_ICONS: Record<string, React.ReactNode> = {
  'Caméras IP': <Camera className="h-4 w-4" aria-hidden="true" />,
  'Switch PoE': <Network className="h-4 w-4" aria-hidden="true" />,
  'Enregistreur NVR': <HardDrive className="h-4 w-4" aria-hidden="true" />,
  'Connexion Internet': <Globe2 className="h-4 w-4" aria-hidden="true" />,
  Smartphone: <Smartphone className="h-4 w-4" aria-hidden="true" />,
};

export const SecuritySection: React.FC = () => {
  return (
    <section id="securite" className="relative overflow-hidden bg-[#071523] pt-12 pb-16 text-white lg:pt-16 lg:pb-24">
      <div
        className="pointer-events-none absolute inset-0 dot-grid-dark opacity-40 [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_75%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-brand/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-navy shadow-2xl">
              <img
                src={IMAGES.surveillance}
                alt="Caméra de vidéosurveillance IP installée dans un couloir de bureaux"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071523] via-transparent to-transparent opacity-80" aria-hidden="true" />

              <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-ink/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
                Surveillance active
              </div>

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-ink/70 p-3.5 backdrop-blur">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">
                    <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold text-white">Images accessibles à distance</p>
                    <p className="text-[10.5px] text-white/55">Caméras IP · NVR · Smartphone</p>
                  </div>
                </div>
                <span className="hidden rounded-full border border-white/15 px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-white/60 sm:inline-block">
                  Dakar
                </span>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-[11px] text-white/60">
              <span className="h-px w-8 bg-brand/60" aria-hidden="true" />
              Audit · Proposition · Matériel · Installation · Configuration · Maintenance
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              Protéger vos locaux
            </div>

            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] text-white sm:text-4xl lg:text-[2.85rem]">
              Une caméra mal choisie ou mal placée ne protège personne.
            </h2>

            <p className="mt-5 text-[14.5px] leading-[1.75] text-white/60">
              Avant de parler matériel, nous cherchons à comprendre ce que vous voulez réellement
              surveiller, et comment vous comptez consulter les images au quotidien.
            </p>

            <h3 className="mt-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
              Ce que nous proposons
            </h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {SECURITY_OFFERINGS.map((item) => (
                <li key={item} className="flex gap-2.5 text-[12.5px] leading-snug text-white/75">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand">
                    <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={getWhatsAppLink(WHATSAPP_MESSAGES.securite)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-brand-deep px-6 text-[13px] font-semibold text-white transition-colors hover:bg-brand-deeper"
              >
                Étudier ma surveillance
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <span className="text-[11.5px] text-white/60">
                Estimation gratuite · Matériel facturé séparément
              </span>
            </div>
          </Reveal>
        </div>

        {/* Architecture */}
        <Reveal delay={80}>
          <div className="mt-16 rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 lg:p-8">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
                  Une architecture pensée pour durer
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white sm:text-2xl">
                  Chaque maillon est choisi en fonction du précédent.
                </h3>
              </div>
              <p className="max-w-md text-[12px] leading-relaxed text-white/60">
                Une installation type s'organise ainsi, de la captation à la consultation mobile. Pas
                de matériel posé au hasard.
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-1.5">
              {ARCHITECTURE_CHAIN.map((node, index) => (
                <React.Fragment key={node.label}>
                  <div className="flex flex-1 items-center gap-3 rounded-2xl border border-white/10 bg-ink/60 px-4 py-3 sm:min-w-[150px]">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand/15 text-brand">
                      {CHAIN_ICONS[node.label]}
                    </span>
                    <div>
                      <p className="text-[12px] font-semibold text-white">{node.label}</p>
                      <p className="text-[9.5px] uppercase tracking-[0.12em] text-white/60">{node.detail}</p>
                    </div>
                  </div>
                  {index < ARCHITECTURE_CHAIN.length - 1 && (
                    <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 text-brand/70 sm:block" aria-hidden="true" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Questions */}
        <Reveal delay={120}>
          <div className="mt-5 grid overflow-hidden rounded-[1.75rem] border border-brand-deep/30 bg-brand-deep text-white lg:grid-cols-12">
            <div className="p-7 lg:col-span-4 lg:p-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
                Avant de parler prix
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold leading-snug sm:text-2xl">
                Nous posons quatre questions.
              </h3>
              <p className="mt-3 text-[12.5px] leading-relaxed text-white">
                C'est cette méthode qui garantit une solution qui vous ressemble, plutôt qu'un
                équipement générique posé à la va-vite.
              </p>
            </div>
            <div className="grid gap-3 border-t border-white/20 p-5 sm:grid-cols-2 lg:col-span-8 lg:border-l lg:border-t-0 lg:p-7">
              {SECURITY_QUESTIONS.map((question, index) => (
                <div key={question} className="flex gap-3 rounded-2xl bg-white/10 p-3.5">
                  <span className="font-mono text-[10px] font-semibold text-white">0{index + 1}</span>
                  <p className="text-[12px] leading-snug text-white">{question}</p>
                </div>
              ))}
              <a
                href={getWhatsAppLink(WHATSAPP_MESSAGES.securite)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/25 px-3.5 py-3 text-[12px] font-semibold text-white transition-colors hover:bg-white hover:text-brand-deep sm:col-span-2"
              >
                Répondre à ces questions avec nous
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
