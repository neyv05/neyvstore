import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { CLIENT_TESTIMONIALS } from '../data/content.ts';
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
 * Témoignages clients.
 * Ne rend rien tant que CLIENT_TESTIMONIALS est vide : aucun avis fictif.
 */
export const TestimonialsSection: React.FC = () => {
  const [index, setIndex] = useState(0);
  if (CLIENT_TESTIMONIALS.length === 0) return null;

  const current = CLIENT_TESTIMONIALS[index % CLIENT_TESTIMONIALS.length];
  const go = (delta: number) =>
    setIndex((value) => (value + delta + CLIENT_TESTIMONIALS.length) % CLIENT_TESTIMONIALS.length);

  return (
    <section
      aria-label="Témoignages clients"
      className="relative overflow-hidden bg-ink py-16 text-white lg:py-24"
    >
      <div
        className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-brand/12 blur-[110px]"
        aria-hidden="true"
      />

      <div className="container-page relative">
        <Reveal>
          <SectionHeading
            light
            eyebrow="Témoignages"
            title="Ce que nos clients disent de nous."
            description="Des retours de clients accompagnés par NeyvStore."
          />
        </Reveal>

        <Reveal delay={100} className="mx-auto mt-12 max-w-3xl">
          <figure className="relative rounded-3xl border border-white/10 bg-white p-7 text-ink shadow-soft sm:p-10">
            <Quote className="absolute right-7 top-7 h-10 w-10 text-brand-soft" aria-hidden="true" />

            <div className="flex gap-1 text-amber-500" aria-label={`Note : ${current.rating} sur 5`}>
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Star
                  key={starIndex}
                  className={`h-4 w-4 ${starIndex < current.rating ? 'fill-current' : 'text-line'}`}
                  aria-hidden="true"
                />
              ))}
            </div>

            <blockquote className="mt-5 text-[15px] leading-[1.8] text-ink/80 sm:text-[17px]">
              « {current.quote} »
            </blockquote>

            <figcaption className="mt-7 flex items-center gap-4 border-t border-line pt-6">
              {current.avatar ? (
                <img
                  src={current.avatar}
                  alt=""
                  className="h-12 w-12 rounded-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <span
                  className="grid h-12 w-12 place-items-center rounded-full bg-ink font-display text-sm font-bold text-brand"
                  aria-hidden="true"
                >
                  {initials(current.clientName)}
                </span>
              )}
              <span>
                <span className="block font-display text-[15px] font-bold text-ink">
                  {current.clientName}
                </span>
                {current.company && (
                  <span className="block text-[12px] text-muted">{current.company}</span>
                )}
              </span>
            </figcaption>
          </figure>

          {CLIENT_TESTIMONIALS.length > 1 && (
            <div className="mt-7 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Témoignage précédent"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white transition-all duration-300 ease-in-out hover:-translate-x-0.5 hover:border-brand hover:bg-brand hover:text-ink"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex gap-2" role="tablist" aria-label="Choisir un témoignage">
                {CLIENT_TESTIMONIALS.map((testimonial, dotIndex) => (
                  <button
                    key={`${testimonial.clientName}-${dotIndex}`}
                    type="button"
                    role="tab"
                    aria-selected={dotIndex === index}
                    aria-label={`Témoignage de ${testimonial.clientName}`}
                    onClick={() => setIndex(dotIndex)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      dotIndex === index ? 'w-7 bg-brand' : 'w-2 bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Témoignage suivant"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-white transition-all duration-300 ease-in-out hover:translate-x-0.5 hover:border-brand hover:bg-brand hover:text-ink"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
};
