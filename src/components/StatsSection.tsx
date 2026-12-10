import React, { useEffect, useRef, useState } from 'react';
import { MapPin, MonitorSmartphone, Network, Users } from 'lucide-react';
import { IMAGES } from '../data/images.ts';

/**
 * Chiffres clés : uniquement des indicateurs vérifiables du projet
 * (6 expertises couvertes, 9 activités, 1 interlocuteur unique).
 * Aucune statistique commerciale n'est inventée.
 */
const INDICATORS = [
  { value: 6, suffix: '', label: "Pôles d'expertise", icon: MonitorSmartphone },
  { value: 9, suffix: '', label: 'Activités couvertes', icon: Network },
  { value: 1, suffix: '', label: 'Interlocuteur unique', icon: Users },
];

const useCountUp = (target: number) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
      setValue(target);
      return;
    }

    let frame = 0;
    let start = 0;
    const duration = 1400;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();

        const tick = (now: number) => {
          if (!start) start = now;
          const progress = Math.min((now - start) / duration, 1);
          setValue(Math.round(progress * target));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return { ref, value };
};

const Indicator: React.FC<(typeof INDICATORS)[number]> = ({ value, suffix, label, icon: Icon }) => {
  const counter = useCountUp(value);

  return (
    <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-brand/50 hover:bg-white/[0.09] sm:p-6">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/15 text-brand">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <p className="mt-4 font-display text-4xl font-extrabold tabular-nums text-white">
        <span ref={counter.ref}>{counter.value}</span>
        {suffix}
      </p>
      <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">
        {label}
      </p>
    </div>
  );
};

export const StatsSection: React.FC = () => {
  return (
    <section aria-label="NeyvStore en chiffres" className="relative overflow-hidden bg-ink py-12 text-white lg:py-16">
      <img
        src={IMAGES.heroInfrastructure}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-20"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/70" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 dot-grid-dark opacity-10" aria-hidden="true" />

      <div className="container-page relative grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <span className="eyebrow eyebrow-light">Notre expertise en chiffres</span>
          <h2 className="mt-4 max-w-md font-display text-3xl font-extrabold leading-[1.15] text-white sm:text-4xl lg:text-[2.6rem]">
            Une équipe complète pour vos installations.
          </h2>
          <p className="mt-5 max-w-md text-[14.5px] leading-relaxed text-white/60">
            Informatique, réseaux, vidéosurveillance, contrôle d'accès, alarmes et solutions
            numériques : nous couvrons l'ensemble de votre infrastructure, sans multiplier les
            prestataires.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-5">
          {INDICATORS.map((indicator) => (
            <Indicator key={indicator.label} {...indicator} />
          ))}
          <div className="flex flex-col justify-center rounded-2xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-brand/50 sm:p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand/15 text-brand">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-4 font-display text-xl font-extrabold text-white">Dakar</p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">
              &amp; environs
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
