import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/content.ts';
import { Reveal } from './Reveal.tsx';
import { SectionHeading } from './ui/SectionHeading.tsx';

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

/**
 * Équipe NEYVSTORE.
 * Ne rend rien tant que TEAM_MEMBERS est vide : aucun collaborateur fictif.
 */
export const TeamSection: React.FC = () => {
  if (TEAM_MEMBERS.length === 0) return null;

  return (
    <section id="equipe" className="section-pad bg-white">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Notre équipe"
            title="Les personnes derrière vos installations."
            description="Une équipe technique pluridisciplinaire, du diagnostic à la maintenance."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member, index) => (
            <Reveal key={member.name} delay={index * 80}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_24px_50px_-24px_rgba(255,107,0,0.25)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={`Portrait de ${member.name}, ${member.role}`}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span
                      className="grid h-full w-full place-items-center bg-gradient-to-br from-ink to-navy font-display text-4xl font-extrabold text-brand"
                      aria-hidden="true"
                    >
                      {initials(member.name)}
                    </span>
                  )}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  {member.socials && member.socials.length > 0 && (
                    <div className="absolute bottom-4 left-4 flex gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {member.socials.map((social) => (
                        <a
                          key={social.label}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${social.label} de ${member.name}`}
                          className="grid h-8 w-8 place-items-center rounded-full bg-white/90 text-ink transition-colors hover:bg-brand"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-[17px] font-bold text-ink">{member.name}</h3>
                  <p className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-brand-deep">
                    {member.role}
                  </p>
                  <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted">{member.bio}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
