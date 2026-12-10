import React from 'react';
import { ArrowUpRight, CheckCircle2, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, WHATSAPP_MESSAGES, getWhatsAppLink } from '../data/content.ts';
import { IMAGES } from '../data/images.ts';
import { WaveDivider } from './ui/WaveDivider.tsx';

const ASSURANCES = ['Un seul interlocuteur', 'Devis clair, poste par poste', 'Interventions à Dakar'];

export const Hero: React.FC = () => {
  return (
    <section id="accueil" className="relative isolate overflow-hidden bg-ink text-white">
      {/* Décor */}
      <div
        className="pointer-events-none absolute inset-0 grid-lines-dark opacity-40 [mask-image:radial-gradient(ellipse_at_55%_25%,black,transparent_80%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 -top-24 h-[34rem] w-[34rem] rounded-full bg-brand/15 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-48 left-1/4 h-96 w-96 rounded-full bg-navy/70 blur-[100px]"
        aria-hidden="true"
      />

      <div className="container-page relative grid items-center gap-12 pb-24 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-32 lg:pt-20">
        <div className="lg:col-span-6">
          <div className="inline-flex motion-safe:animate-[rise-in_0.7s_cubic-bezier(0.22,1,0.36,1)_both] items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/80 backdrop-blur">
            <span
              className="h-2 w-2 rounded-full bg-brand shadow-[0_0_0_4px_rgba(255,107,0,0.2)]"
              aria-hidden="true"
            />
            Expertise IT &amp; sécurité électronique
          </div>

          <h1 className="mt-7 max-w-[15ch] font-display text-[clamp(2.5rem,5.1vw,4.4rem)] font-extrabold leading-[1.03] tracking-[-0.04em] text-white motion-safe:animate-[rise-in_0.8s_cubic-bezier(0.22,1,0.36,1)_both] motion-safe:[animation-delay:100ms]">
            Sécurisez ce qui compte.
            <span className="mt-1 block text-brand">Optimisez ce qui fonctionne.</span>
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-[1.8] text-white/65 motion-safe:animate-[rise-in_0.8s_cubic-bezier(0.22,1,0.36,1)_both] motion-safe:[animation-delay:220ms] sm:text-[16.5px]">
            Nous accompagnons les entreprises et les particuliers dans leurs projets informatiques,
            leurs infrastructures réseau et l'installation de solutions de sécurité électronique
            fiables et performantes.
          </p>

          <div className="mt-8 flex flex-col gap-3 motion-safe:animate-[rise-in_0.8s_cubic-bezier(0.22,1,0.36,1)_both] motion-safe:[animation-delay:320ms] sm:flex-row sm:items-center">
            <a
              href="#services"
              className="btn-sheen group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-brand px-7 text-[13.5px] font-bold uppercase tracking-[0.04em] text-ink shadow-[0_16px_36px_-14px_rgba(255,107,0,0.75)] transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-brand-dark focus-visible:outline-white"
            >
              Découvrir nos services
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl border border-white/20 bg-white/[0.04] px-7 text-[13.5px] font-semibold text-white transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/10"
            >
              <Phone className="h-4 w-4 text-brand" aria-hidden="true" />
              Contacter un expert
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-[11.5px] font-medium text-white/65 motion-safe:animate-[rise-in_0.8s_cubic-bezier(0.22,1,0.36,1)_both] motion-safe:[animation-delay:420ms]">
            {ASSURANCES.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Composition photographique */}
        <div className="relative mx-auto w-full max-w-[34rem] motion-safe:animate-[rise-in_0.9s_cubic-bezier(0.22,1,0.36,1)_both] motion-safe:[animation-delay:240ms] lg:col-span-6 lg:max-w-none">
          <div className="absolute -inset-3 rounded-[2.25rem] border border-white/12" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[1.9rem] border border-white/15 bg-navy shadow-[0_40px_90px_-40px_rgba(0,0,0,0.85)]">
            <div className="relative aspect-[4/3] sm:aspect-[5/4]">
              <img
                src={IMAGES.heroInfrastructure}
                alt="Baie réseau et infrastructure informatique installée par NeyvStore à Dakar"
                className="absolute inset-0 h-full w-full object-cover"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/10"
                aria-hidden="true"
              />

              <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3 sm:inset-x-5 sm:top-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-ink/60 px-3 py-2 text-[9.5px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  Installation &amp; maintenance
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-ink/60 px-3 py-2 text-[10px] font-semibold text-white backdrop-blur">
                  <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  Dakar
                </span>
              </div>

              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-ink/80 p-4 backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-ink">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-[13px] font-bold text-white">
                      Une infrastructure pensée pour durer
                    </p>
                    <p className="mt-1 text-[10.5px] leading-relaxed text-white/60 sm:text-[11px]">
                      Diagnostic · Installation · Configuration · Maintenance
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-2 hidden items-center gap-3 rounded-2xl border border-white/10 bg-navy px-4 py-3 shadow-xl sm:flex lg:-left-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/15 text-brand">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/60">
                Appelez-nous
              </p>
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                className="mt-0.5 block font-mono text-xs font-semibold text-white transition-colors hover:text-brand"
              >
                {COMPANY_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </div>

      <WaveDivider className="absolute inset-x-0 bottom-0 text-white" />
    </section>
  );
};
