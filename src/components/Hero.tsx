import React, { lazy, Suspense, useRef } from 'react';
import { useMotionValueEvent, useScroll } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { COMPANY_INFO, WHATSAPP_MESSAGES, getWhatsAppLink } from '../data/content.ts';
import { IMAGES } from '../data/images.ts';

const Scene3D = lazy(() =>
  import('./Scene3D.tsx').then((module) => ({ default: module.Scene3D })),
);

const PROOF_POINTS = [
  { value: '4', label: "domaines d'expertise", detail: 'IT · Réseaux · Sécurité · Digital' },
  { value: '1', label: 'interlocuteur unique', detail: 'Du diagnostic à la maintenance' },
  { value: '5', label: 'étapes maîtrisées', detail: 'Une démarche suivie de bout en bout' },
  { value: 'Dakar', label: 'et environs', detail: 'Interventions sur site' },
];

export const Hero: React.FC = () => {
  const scenePointer = useRef({ x: 0, y: 0 });
  const scrollProgress = useRef(0);
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    scrollProgress.current = latest;
  });

  return (
    <section
      id="accueil"
      className="relative isolate overflow-hidden bg-[#071523] pb-12 pt-24 text-white sm:pt-28 lg:pb-16 lg:pt-32"
    >
      <div
        className="pointer-events-none absolute inset-0 grid-lines-dark opacity-40 [mask-image:radial-gradient(ellipse_at_55%_20%,black,transparent_78%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-36 -top-20 h-[34rem] w-[34rem] rounded-full bg-brand/15 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-48 left-1/4 h-96 w-96 rounded-full bg-sky-900/20 blur-[100px]"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <h1 className="motion-safe:animate-[rise-in_0.8s_cubic-bezier(0.22,1,0.36,1)_both] motion-safe:[animation-delay:100ms] max-w-[13ch] font-display text-[clamp(2.75rem,5.25vw,4.7rem)] font-semibold leading-[1.02] tracking-[-0.055em] text-white">
              Votre activité,
              <span className="block text-brand">bien connectée.</span>
              <span className="block">Bien protégée.</span>
            </h1>

            <p className="mt-6 motion-safe:animate-[rise-in_0.8s_cubic-bezier(0.22,1,0.36,1)_both] motion-safe:[animation-delay:220ms] max-w-xl text-[15px] leading-[1.8] text-white/65 sm:text-[17px]">
              Informatique, réseaux, Wi-Fi et sécurité électronique à Dakar — du premier diagnostic
              à la maintenance.
            </p>

            <div className="mt-8 motion-safe:animate-[rise-in_0.8s_cubic-bezier(0.22,1,0.36,1)_both] motion-safe:[animation-delay:320ms] flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={getWhatsAppLink(WHATSAPP_MESSAGES.diagnostic)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-brand-deep px-7 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(232,114,42,0.7)] transition-all hover:-translate-y-0.5 hover:bg-brand-deeper focus-visible:outline-white"
              >
                Demander un diagnostic
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
              <a
                href="#expertises"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-7 text-sm font-semibold text-white transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10"
              >
                Voir nos expertises
                <span className="text-brand" aria-hidden="true">→</span>
              </a>
            </div>

            <ul className="mt-7 motion-safe:animate-[rise-in_0.8s_cubic-bezier(0.22,1,0.36,1)_both] motion-safe:[animation-delay:420ms] flex flex-wrap gap-x-5 gap-y-3 text-[11.5px] font-medium text-white/65 sm:text-xs">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand" aria-hidden="true" />
                Devis clair, poste par poste
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand" aria-hidden="true" />
                Sans engagement
              </li>
            </ul>
          </div>

          <div className="hero-scene relative mx-auto w-full max-w-[33rem] motion-safe:animate-[rise-in_0.9s_cubic-bezier(0.22,1,0.36,1)_both] motion-safe:[animation-delay:240ms] lg:col-span-6 lg:max-w-none">
            <div className="hero-scene__backplate" aria-hidden="true" />
            <div className="hero-scene__frame">
              <div className="relative overflow-hidden rounded-[1.65rem] border border-white/15 bg-navy shadow-[0_35px_90px_-40px_rgba(0,0,0,0.8)]">
                <div
                  className="relative aspect-[5/4] sm:aspect-[4/3]"
                  onPointerMove={(event) => {
                    const bounds = event.currentTarget.getBoundingClientRect();
                    if (!bounds.width || !bounds.height) return;
                    scenePointer.current.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
                    scenePointer.current.y = -((event.clientY - bounds.top) / bounds.height) * 2 + 1;
                  }}
                  onPointerLeave={() => {
                    scenePointer.current.x = 0;
                    scenePointer.current.y = 0;
                  }}
                >
                  <img
                    src={IMAGES.heroInfrastructure}
                    alt="Baie réseau et infrastructure informatique installée à Dakar"
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071523] via-[#071523]/10 to-[#071523]/10" aria-hidden="true" />
                  <div className="hero-scene__grid" aria-hidden="true" />
                  <Suspense
                    fallback={
                      <div
                        className="pointer-events-none absolute inset-0 z-10 grid place-items-center bg-ink/35"
                        aria-hidden="true"
                      >
                        <span className="h-10 w-10 animate-pulse rounded-full border border-brand/50 bg-brand/10 shadow-[0_0_40px_rgba(232,114,42,0.2)]" />
                      </div>
                    }
                  >
                    <Scene3D
                      pointerRef={scenePointer}
                      scrollProgressRef={scrollProgress}
                    />
                  </Suspense>

                  <div className="absolute inset-x-4 top-4 z-20 flex items-center justify-between gap-3 sm:inset-x-5 sm:top-5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-ink/60 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur sm:text-[10px]">
                      <Wrench className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                      Installation &amp; maintenance
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-ink/60 px-3 py-2 text-[10px] font-semibold text-white backdrop-blur">
                      <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                      Dakar
                    </span>
                  </div>

                  <div className="absolute inset-x-4 bottom-4 z-20 rounded-2xl border border-white/15 bg-ink/80 p-4 backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                        <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-white">
                          Une infrastructure pensée pour durer
                        </p>
                        <p className="mt-1 text-[10.5px] leading-relaxed text-white/55 sm:text-[11px]">
                          Audit · Installation · Configuration · Maintenance
                        </p>
                      </div>
                      <span className="ml-auto hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-brand sm:flex">
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="mt-14 motion-safe:animate-[rise-in_0.9s_cubic-bezier(0.22,1,0.36,1)_both] motion-safe:[animation-delay:480ms] border-t border-white/15 pt-7 sm:mt-16 sm:pt-8">
          <dl className="grid grid-cols-2 gap-x-5 gap-y-6 lg:grid-cols-4 lg:gap-x-8">
            {PROOF_POINTS.map((stat) => (
              <div key={stat.label} className="border-l border-brand/70 pl-4 sm:pl-5">
                <dt className="font-mono text-2xl font-semibold tabular-nums tracking-tight text-white sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white/80 sm:text-[11px]">
                  {stat.label}
                </dd>
                <dd className="mt-1.5 text-[10px] leading-relaxed text-white/60 sm:text-[11px]">
                  {stat.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
