import React from 'react';
import { ArrowUpRight, BellRing, Fingerprint, Globe, Network, Video, Wrench } from 'lucide-react';
import { Reveal } from './Reveal.tsx';
import { SectionHeading } from './ui/SectionHeading.tsx';
import { IMAGES } from '../data/images.ts';

const SERVICES = [
  {
    title: 'Maintenance informatique',
    description:
      'Diagnostic, entretien, réparation et optimisation de vos équipements informatiques.',
    image: IMAGES.itSupport,
    icon: Wrench,
  },
  {
    title: 'Infrastructure réseau',
    description:
      'Installation, configuration et maintenance de vos infrastructures réseau et équipements de communication.',
    image: IMAGES.networkRack,
    icon: Network,
  },
  {
    title: 'Vidéosurveillance',
    description:
      'Systèmes IP, analogiques et thermiques, accessibles depuis vos appareils, avec enregistrement fiable.',
    image: IMAGES.surveillance,
    icon: Video,
  },
  {
    title: "Contrôle d'accès",
    description:
      'Sécurisez vos accès avec des solutions par badge, code, biométrie et gestion des autorisations.',
    image: IMAGES.modernOffice,
    icon: Fingerprint,
  },
  {
    title: 'Alarmes et détection',
    description:
      'Protégez vos locaux grâce à des dispositifs de détection, d’alerte et de surveillance adaptés.',
    image: IMAGES.serverRoom,
    icon: BellRing,
  },
  {
    title: 'Solutions numériques',
    description:
      'Conception et développement de sites web et solutions numériques adaptées à vos activités.',
    image: IMAGES.developerTeam,
    icon: Globe,
  },
];

export const DomainsSection: React.FC = () => {
  return (
    <section id="services" className="section-pad relative overflow-hidden bg-cream">
      <div
        className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-brand/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <Reveal>
          <SectionHeading
            eyebrow="Nos services"
            title="Des solutions technologiques adaptées à vos besoins."
            description="De l'installation à la maintenance, NeyvStore vous accompagne dans la mise en place de solutions fiables et performantes."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 80}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_24px_50px_-22px_rgba(255,107,0,0.28)]">
                  <span
                    className="absolute inset-x-6 top-0 z-10 h-px bg-gradient-to-r from-transparent via-brand to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />

                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={service.image}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-ink/45 via-ink/5 to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute -bottom-6 left-6 grid h-12 w-12 place-items-center rounded-xl bg-brand text-ink shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:bg-ink group-hover:text-brand">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6 pt-9">
                    <h3 className="font-display text-[19px] font-bold text-ink">{service.title}</h3>
                    <p className="mt-2.5 text-[13px] leading-relaxed text-muted">
                      {service.description}
                    </p>
                    <a
                      href="#contact"
                      className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[12px] font-bold uppercase tracking-[0.05em] text-brand-deep transition-all duration-300 hover:text-brand group-hover:gap-2.5"
                    >
                      Découvrir le service
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
