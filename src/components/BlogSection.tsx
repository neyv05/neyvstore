import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, ChevronDown } from 'lucide-react';
import { IMAGES } from '../data/images.ts';
import { Reveal } from './Reveal.tsx';
import { SectionHeading } from './ui/SectionHeading.tsx';

/**
 * Conseils techniques rédigés à partir des services réels de NeyvStore.
 * Pas de fausses dates ni de faux auteurs : les cartes se déplient sur place.
 */
const ARTICLES = [
  {
    category: 'Réseaux',
    readingTime: '2 min',
    title: 'Wi-Fi qui ralentit : les trois causes les plus fréquentes',
    excerpt:
      "Un Wi-Fi qui sature en fin de journée vient rarement du fournisseur d'accès.",
    image: IMAGES.networkRack,
    body:
      "Les causes les plus fréquentes : un canal saturé par les réseaux voisins, un point d'accès mal placé (souvent enfermé dans un placard technique) et un routeur qui mélange invités, caméras et postes de travail sur le même réseau. Avant de changer de matériel : vérifier le canal utilisé, remonter l'antenne au centre des locaux et isoler les flux (VLAN) si votre équipement le permet.",
  },
  {
    category: 'Vidéosurveillance',
    readingTime: '2 min',
    title: 'Caméras : où les placer pour qu’elles servent vraiment',
    excerpt: 'Une caméra bien placée vaut mieux que quatre caméras mal orientées.',
    image: IMAGES.surveillance,
    body:
      "Couvrez d'abord les accès (porte, portail, allée), pas les couloirs vides. Placez les caméras entre 2,5 et 3 mètres, orientées vers la lumière et jamais face au soleil, et enfermez l'enregistreur (NVR) dans un local fermé. Vérifiez enfin que l'accès distant est protégé par un mot de passe unique et à jour.",
  },
  {
    category: 'Maintenance',
    readingTime: '2 min',
    title: 'Onduleurs : le contrôle que l’on oublie trop souvent',
    excerpt: 'Un onduleur dont la batterie est morte ne protège plus rien.',
    image: IMAGES.serverRoom,
    body:
      "Les micro-coupures abîment les disques et les switchs. Testez vos onduleurs une fois par an : débranchez le secteur quelques secondes et vérifiez que les équipements critiques tiennent. Une batterie se remplace tous les 3 à 5 ans ; notez sa date de mise en service sur l'appareil.",
  },
];

export const BlogSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="blog" className="section-pad bg-white">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Actualités & conseils"
            title="Actualités, conseils et expertise technique."
            description="Des réponses concrètes aux questions que nous rencontrons le plus souvent sur le terrain."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {ARTICLES.map((article, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={article.title} delay={index * 80}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_24px_50px_-24px_rgba(255,107,0,0.25)]">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={article.image}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-ink backdrop-blur">
                      <BookOpen className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                      {article.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Lecture · {article.readingTime}
                    </p>
                    <h3 className="mt-2 font-display text-[17px] font-bold leading-snug text-ink">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{article.excerpt}</p>

                    <div
                      id={`article-panel-${index}`}
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="border-l-2 border-brand/60 pl-3 text-[12.5px] leading-relaxed text-ink/70">
                          {article.body}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`article-panel-${index}`}
                      className="mt-auto inline-flex items-center gap-1.5 pt-5 text-left text-[12px] font-bold uppercase tracking-[0.05em] text-brand-deep transition-colors hover:text-brand"
                    >
                      {isOpen ? "Refermer l'article" : "Lire l'article"}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#faq"
            className="group inline-flex items-center gap-2 rounded-xl border border-line bg-cream px-5 py-3 text-[12px] font-bold uppercase tracking-[0.05em] text-ink transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-brand/50 hover:text-brand-deep"
          >
            Voir toutes les questions fréquentes
            <ArrowUpRight className="h-4 w-4 text-brand" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
