import React from 'react';
import { COMPANY_INFO } from '../data/content.ts';

const METRICS = [
  { value: '150+', label: 'interventions réalisées à Dakar' },
  { value: '< 2h', label: 'délai moyen de réponse' },
  { value: '99%', label: 'clients sous contrat renouvelés' },
  { value: '24/7', label: 'support NEYVSTORE CARE' },
];

export const TrustBar: React.FC = () => {
  return (
    <section aria-label="NeyvStore en chiffres" className="border-b border-line bg-cream">
      <div className="container-page py-12 lg:py-16">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {METRICS.map((metric, index) => (
            <MetricCard key={metric.label} metric={metric} index={index} />
          ))}
        </div>

        <div className="divider-soft mt-10 mb-6" aria-hidden="true" />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7">
          <span className="shrink-0 text-[9px] font-semibold uppercase tracking-[0.18em] text-muted">
            Nous accompagnons
          </span>
          <div className="flex flex-wrap gap-2">
            {COMPANY_INFO.targets.map((target, index) => (
              <span
                key={target}
                className={`rounded-full border px-3 py-1.5 text-[10px] font-medium transition-colors sm:text-[10.5px] ${
                  index === 0
                    ? 'border-brand-deep/20 bg-brand-soft/60 text-brand-deep'
                    : 'border-line/80 bg-white text-ink/65'
                }`}
              >
                {target}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const MetricCard: React.FC<{ metric: { value: string; label: string }; index: number }> = ({
  metric,
  index,
}) => {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    const timer = window.setTimeout(() => setMounted(true), 60 + index * 90);
    return () => window.clearTimeout(timer);
  }, [index]);

  return (
    <div
      className={`group rounded-2xl border border-line bg-white p-6 shadow-[0_12px_30px_-24px_rgba(8,25,42,0.18)] transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-brand-deep/40 hover:shadow-[0_20px_45px_-20px_rgba(232,114,42,0.22)] ${
        mounted ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      }`}
    >
      <p className="font-mono text-3xl font-semibold tabular-nums tracking-tight text-brand-deep sm:text-4xl">
        {metric.value}
      </p>
      <p className="mt-2 text-[11px] font-medium leading-snug text-muted sm:text-xs">
        {metric.label}
      </p>
    </div>
  );
};
