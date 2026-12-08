import React from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Logo } from './Logo.tsx';
import { COMPANY_INFO, WHATSAPP_MESSAGES, getWhatsAppLink } from '../data/content.ts';

const EXPERTISE_LINKS = [
  { label: 'Informatique', href: '#expertises' },
  { label: 'Réseaux & Wi-Fi', href: '#expertises' },
  { label: 'Sécurité électronique', href: '#securite' },
  { label: 'Digitalisation', href: '#expertises' },
];

const OFFER_LINKS = [
  { label: 'Neyvstore Diagnostic', href: '#offres' },
  { label: 'Neyvstore Care', href: '#offres' },
  { label: 'Neyvstore Security', href: '#securite' },
  { label: 'Neyvstore Digital', href: '#offres' },
];

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#06121f] text-white">
      <div
        className="pointer-events-none absolute inset-0 grid-lines-dark opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
        aria-hidden="true"
      />

      <div className="container-page relative pt-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#accueil" aria-label="NeyvStore — haut de page">
              <Logo variant="light" size="md" />
            </a>
            <p className="mt-5 max-w-xs text-[13px] leading-[1.75] text-white/60">
              Solutions informatiques, réseaux et sécurité électronique.
              Nous aidons les entreprises, commerces et institutions à Dakar à garder des systèmes
              fiables et des locaux surveillés.
            </p>
            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
              Sécurisez ce qui compte.
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">
              Expertises
            </p>
            <ul className="mt-4 space-y-2.5">
              {EXPERTISE_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[12.5px] text-white/60 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">
              Offres
            </p>
            <ul className="mt-4 space-y-2.5">
              {OFFER_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-[12.5px] text-white/60 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">
              Contact
            </p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="flex items-center gap-3 text-[12.5px] text-white/70 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 text-brand" aria-hidden="true" />
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-3 text-[12.5px] text-white/70 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-brand" aria-hidden="true" />
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-[12.5px] text-white/70">
                <MapPin className="h-4 w-4 text-brand" aria-hidden="true" />
                {COMPANY_INFO.zone}, Sénégal
              </li>
            </ul>

            <a
              href={getWhatsAppLink(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-5 inline-flex items-center gap-2 rounded-full bg-brand-deep px-4 py-2.5 text-[11.5px] font-semibold text-white transition-colors hover:bg-brand-deeper"
            >
              WhatsApp direct
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pb-8 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-white/60">
            © {currentYear} NeyvStore. Tous droits réservés.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-white/60">
            <span>Dakar, Sénégal</span>
            <a
              href="/mentions-legales/"
              className="font-semibold text-white/60 underline-offset-2 transition-colors hover:text-white hover:underline"
            >
              Mentions légales &amp; confidentialité
            </a>
          </div>
        </div>

        <p
          className="pointer-events-none select-none overflow-hidden pb-2 text-center font-display text-[clamp(3.2rem,13vw,10rem)] font-bold leading-[0.8] tracking-[-0.07em] text-white/[0.04]"
          aria-hidden="true"
        >
          NEYVSTORE
        </p>
      </div>
    </footer>
  );
};
