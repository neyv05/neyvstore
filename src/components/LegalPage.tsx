import React from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, HOSTING_DETAILS, HOSTING_PROVIDER, LEGAL_INFO } from '../data/content.ts';
import { Logo } from './Logo.tsx';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="mt-10">
    <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
    <div className="mt-3 space-y-3 text-[14px] leading-[1.8] text-muted">{children}</div>
  </section>
);

/**
 * Page Mentions légales — route /mentions-legales/.
 * Contenu factuel : éditeur, hébergeur (configurable), PI, données personnelles,
 * cookies, droit applicable. Aucune donnée inventée (RCCM, capital, etc.).
 */
export const LegalPage: React.FC = () => {
  const host = HOSTING_DETAILS[HOSTING_PROVIDER];

  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink selection:bg-brand selection:text-white">
      <header className="border-b border-line bg-white/70 backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <a href="/" aria-label="NeyvStore — retour à l'accueil" className="flex items-center gap-3">
            <Logo variant="dark" size="md" />
          </a>
          <a
            href="/"
            className="group inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-semibold text-ink transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-brand-deep hover:text-brand-deep"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
            Retour au site
          </a>
        </div>
      </header>

      <main className="container-page max-w-3xl flex-1 py-14 lg:py-20">
        <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-deep">
          <span className="h-px w-8 bg-brand" aria-hidden="true" />
          Informations légales
        </div>
        <h1 className="mt-4 font-display text-3xl font-semibold leading-[1.12] text-ink sm:text-4xl">
          Mentions légales &amp; confidentialité
        </h1>
        <p className="mt-4 text-[13px] text-muted">Dernière mise à jour : {LEGAL_INFO.lastUpdated}</p>

        <Section title="1. Éditeur du site">
          <p>
            Le site est édité par <strong className="text-ink">{COMPANY_INFO.name}</strong>,{' '}
            {COMPANY_INFO.activity.toLowerCase()}, située à {COMPANY_INFO.city}, {COMPANY_INFO.country}.
          </p>
          <p>
            Téléphone :{' '}
            <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="font-semibold text-brand-deep underline underline-offset-2">
              {COMPANY_INFO.phone}
            </a>
            <br />
            E-mail :{' '}
            <a href={`mailto:${COMPANY_INFO.email}`} className="font-semibold text-brand-deep underline underline-offset-2">
              {COMPANY_INFO.email}
            </a>
          </p>
          <p>Directeur de la publication : {LEGAL_INFO.publicationDirector}.</p>
        </Section>

        <Section title="2. Hébergement">
          <p>
            Le site est hébergé par <strong className="text-ink">{host.name}</strong>, {host.address} —{' '}
            <a href={host.site} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-deep underline underline-offset-2">
              {host.site.replace('https://', '')}
            </a>
            .
          </p>
        </Section>

        <Section title="3. Propriété intellectuelle">
          <p>
            L'ensemble des contenus du site (textes, photographies, illustrations, logo, identité visuelle,
            structure) est la propriété exclusive de {COMPANY_INFO.name}, sauf mention contraire. Toute
            reproduction, représentation ou diffusion, totale ou partielle, sans autorisation écrite
            préalable est interdite et constitue un contrefaçon.
          </p>
        </Section>

        <Section title="4. Données personnelles">
          <p>
            À la validation du formulaire, votre navigateur ouvre WhatsApp avec les informations saisies
            dans un message prérempli. Le site ne stocke pas ces informations sur ses propres serveurs.
            WhatsApp les reçoit à l'ouverture du lien ; si vous envoyez le message, elles sont ensuite
            traitées par {COMPANY_INFO.name} afin de répondre à votre demande ou d'établir un devis.
          </p>
          <p>
            Les demandes reçues directement par {COMPANY_INFO.name} sont conservées pendant{' '}
            {LEGAL_INFO.dataRetention}. Conformément à la {LEGAL_INFO.privacyLaw}, vous pouvez demander
            l'accès, la rectification ou la suppression des données vous concernant en écrivant à{' '}
            <a href={`mailto:${COMPANY_INFO.email}`} className="font-semibold text-brand-deep underline underline-offset-2">
              {COMPANY_INFO.email}
            </a>
            . Toute demande est traitée dans les meilleurs délais.
          </p>
        </Section>

        <Section title="5. Cookies & mesure d'audience">
          <p>
            Le site ne dépose aucun cookie publicitaire ou de mesure d'audience et ne comporte pas d'espace
            commercial connecté.
          </p>
          <p>
            Les polices d'écriture sont chargées depuis les serveurs de Google Fonts ; cette requête peut
            transmettre des données techniques, comme votre adresse IP, à Google. Le formulaire de contact
            ouvre WhatsApp uniquement lorsque vous le validez.
          </p>
        </Section>

        <Section title="6. Liens externes & responsabilité">
          <p>
            Les liens vers des services tiers (WhatsApp, Google Maps, réseaux sociaux) sont fournis pour
            votre commodité. {COMPANY_INFO.name} ne contrôle pas ces services et ne saurait être tenue
            responsable de leur contenu ou de leur disponibilité.
          </p>
          <p>
            Les tarifs affichés sont indicatifs et ne constituent pas une offre contractuelle ; seul un devis
            signé après diagnostic engage les parties.
          </p>
        </Section>

        <Section title="7. Droit applicable">
          <p>
            Le site et ses mentions légales sont soumis au droit sénégalais. En cas de litige et à défaut de
            résolution amiable, compétence est attribuée aux tribunaux de Dakar.
          </p>
        </Section>

        <div className="mt-12 flex items-start gap-3 rounded-2xl border border-line bg-white p-5">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-deep" aria-hidden="true" />
          <p className="text-[13px] leading-relaxed text-muted">
            Une question sur ces mentions ou sur vos données ? Écrivez-nous à{' '}
            <a href={`mailto:${COMPANY_INFO.email}`} className="font-semibold text-brand-deep underline underline-offset-2">
              {COMPANY_INFO.email}
            </a>{' '}
            ou appelez le {COMPANY_INFO.phone}.
          </p>
        </div>
      </main>

      <footer className="border-t border-line bg-white py-6">
        <div className="container-page flex flex-col items-center justify-between gap-3 text-[12px] text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. Tous droits réservés.</p>
          <a href="/" className="font-semibold text-brand-deep transition-colors hover:text-brand-deeper">
            Retour à l'accueil
          </a>
        </div>
      </footer>
    </div>
  );
};
