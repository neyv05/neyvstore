import React from 'react';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO, WHATSAPP_MESSAGES, getWhatsAppLink } from '../data/content.ts';
import { Logo } from './Logo.tsx';

const NAVIGATION = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#a-propos' },
  { label: 'Services', href: '#services' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Contact', href: '#contact' },
];

const SERVICES = [
  'Maintenance informatique',
  'Infrastructure réseau',
  'Vidéosurveillance',
  "Contrôle d'accès",
  'Alarmes & détection',
  'Solutions numériques',
];

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-brand/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-page relative py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Marque */}
          <div className="lg:col-span-4">
            <Logo variant="light" size="md" />
            <p className="mt-5 max-w-xs text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
              {COMPANY_INFO.slogan}
            </p>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-white/55">
              Solutions informatiques, infrastructures réseau et sécurité électronique à Dakar.
              Installation, configuration et maintenance.
            </p>
            <div className="mt-6 flex gap-2">
              <a
                href={getWhatsAppLink(WHATSAPP_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp NeyvStore"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-ink"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`tel:${COMPANY_INFO.phoneRaw}`}
                aria-label="Appeler NeyvStore"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-ink"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                aria-label="Écrire à NeyvStore"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-ink"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Navigation du pied de page" className="lg:col-span-2">
            <h2 className="font-display text-[12px] font-extrabold uppercase tracking-[0.14em] text-white">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3">
              {NAVIGATION.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-[12.5px] text-white/55 transition-colors hover:text-white"
                  >
                    <span
                      className="h-1 w-1 rounded-full bg-brand opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services du pied de page" className="lg:col-span-3">
            <h2 className="font-display text-[12px] font-extrabold uppercase tracking-[0.14em] text-white">
              Services
            </h2>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="group inline-flex items-center gap-2 text-[12.5px] text-white/55 transition-colors hover:text-white"
                  >
                    <span
                      className="h-1 w-1 rounded-full bg-brand opacity-0 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-[12px] font-extrabold uppercase tracking-[0.14em] text-white">
              Contact
            </h2>
            <ul className="mt-5 space-y-3.5 text-[12.5px] text-white/55">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                Dakar, Sénégal
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="transition-colors hover:text-white">
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="font-mono tabular-nums transition-colors hover:text-white"
                >
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                <a
                  href={getWhatsAppLink(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp
                </a>
              </li>
            </ul>

            <a
              href="#contact"
              className="group mt-6 inline-flex min-h-10 items-center gap-2 rounded-xl bg-brand px-4 text-[11px] font-bold uppercase tracking-[0.06em] text-ink transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-brand-dark"
            >
              Demander un devis
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11.5px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} NEYVSTORE. Tous droits réservés.</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href="/mentions-legales" className="transition-colors hover:text-white/80">
              Mentions légales
            </a>
            <a href="/mentions-legales" className="transition-colors hover:text-white/80">
              Politique de confidentialité
            </a>
            <a href="/mentions-legales" className="transition-colors hover:text-white/80">
              Conditions d'utilisation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
