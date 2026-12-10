import React from 'react';
import { BellRing, Fingerprint, Globe, MonitorSmartphone, Network, Video } from 'lucide-react';

const EXPERTISES = [
  { label: 'Informatique', icon: MonitorSmartphone },
  { label: 'Réseaux', icon: Network },
  { label: 'Vidéosurveillance', icon: Video },
  { label: "Contrôle d'accès", icon: Fingerprint },
  { label: 'Alarmes', icon: BellRing },
  { label: 'Solutions numériques', icon: Globe },
];

/** Bande des domaines d'expertise NEYVSTORE. */
export const TrustBar: React.FC = () => {
  return (
    <section aria-label="Nos domaines d'expertise" className="border-b border-line bg-white">
      <div className="container-page">
        <div className="grid grid-cols-2 gap-y-6 py-8 sm:grid-cols-3 lg:grid-cols-6 lg:gap-y-0 lg:divide-x lg:divide-brand/30 lg:py-7">
          {EXPERTISES.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="group flex items-center justify-center gap-2.5 px-2 lg:px-3"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand-deep transition-all duration-300 ease-in-out group-hover:scale-105 group-hover:bg-brand group-hover:text-ink">
                <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="text-[11.5px] font-semibold leading-tight text-ink/75 transition-colors group-hover:text-ink">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
