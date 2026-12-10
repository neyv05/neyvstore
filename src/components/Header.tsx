import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Mail, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { COMPANY_INFO, WHATSAPP_MESSAGES, getWhatsAppLink } from '../data/content.ts';
import { Logo } from './Logo.tsx';

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#a-propos' },
  { label: 'Services', href: '#services' },
  { label: 'Solutions', href: '#offres' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

const SERVICE_MENU = [
  'Maintenance informatique',
  'Infrastructure réseau',
  'Vidéosurveillance',
  "Contrôle d'accès",
  'Alarmes & détection',
  'Solutions numériques',
];

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('#accueil');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const quoteUrl = getWhatsAppLink(WHATSAPP_MESSAGES.general);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);

      // Scroll-spy : section visible = lien actif
      const offset = window.scrollY + 160;
      let current = '#accueil';
      NAV_LINKS.forEach((link) => {
        const section = document.querySelector(link.href) as HTMLElement | null;
        if (section && section.offsetTop <= offset) current = link.href;
      });
      setActive(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50">
      {/* Niveau 1 : bandeau utilitaire */}
      <div className="hidden bg-ink text-white md:block">
        <div className="container-page flex h-9 items-center justify-between gap-6 text-[11.5px] text-white/65">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              Dakar, Sénégal
            </span>
            <a href={`mailto:${COMPANY_INFO.email}`} className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <Mail className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              {COMPANY_INFO.email}
            </a>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={getWhatsAppLink(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <MessageCircle className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              WhatsApp
            </a>
            <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-brand">
              <Phone className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              {COMPANY_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Niveau 2 : navigation principale */}
      <div
        className={`border-b bg-white transition-shadow duration-300 ${
          isScrolled ? 'border-line shadow-[0_10px_30px_-24px_rgba(10,25,47,0.45)]' : 'border-line/70'
        }`}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[76px]">
          <a href="#accueil" className="flex shrink-0 items-center" aria-label="NeyvStore — retour à l'accueil">
            <Logo variant="dark" size="md" />
          </a>

          <nav aria-label="Navigation principale" className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href;
              const hasSubmenu = link.href === '#services';

              return (
                <div key={link.href} className="group relative">
                  <a
                    href={link.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative inline-flex items-center gap-1 whitespace-nowrap px-3 py-2 font-display text-[13.5px] font-semibold transition-colors ${
                      isActive ? 'text-ink' : 'text-ink/65 hover:text-ink'
                    }`}
                  >
                    {link.label}
                    {hasSubmenu && <ChevronDown className="h-3.5 w-3.5 text-brand" aria-hidden="true" />}
                    <span
                      className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                      aria-hidden="true"
                    />
                  </a>

                  {hasSubmenu && (
                    <div className="invisible absolute left-0 top-full z-50 w-64 translate-y-2 rounded-2xl border border-line bg-white p-2 opacity-0 shadow-soft transition-all duration-200 group-hover:visible group-hover:translate-y-1 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-1 group-focus-within:opacity-100">
                      <p className="px-3 pb-1.5 pt-2 text-[9.5px] font-bold uppercase tracking-[0.18em] text-muted">
                        Nos services
                      </p>
                      {SERVICE_MENU.map((service) => (
                        <a
                          key={service}
                          href="#services"
                          className="flex items-center justify-between rounded-lg px-3 py-2 text-[12.5px] font-medium text-ink/75 transition-colors hover:bg-brand-soft hover:text-brand-deep"
                        >
                          {service}
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden min-h-10 items-center gap-2 rounded-xl bg-brand px-4 text-[11.5px] font-bold uppercase tracking-[0.06em] text-ink shadow-[0_10px_24px_-14px_rgba(255,107,0,0.9)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark sm:inline-flex"
            >
              Demander un devis
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-ink transition-colors hover:border-brand/50 hover:text-brand-deep lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="absolute inset-x-0 top-full flex max-h-[calc(100dvh-5rem)] flex-col overflow-y-auto border-t border-line bg-white px-5 pb-8 pt-4 shadow-2xl lg:hidden"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center justify-between border-b border-line/70 py-4 font-display text-[16px] font-semibold transition-colors ${
                  active === link.href ? 'text-brand-deep' : 'text-ink'
                }`}
              >
                {link.label}
                <ArrowUpRight className="h-4 w-4 text-brand" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="mt-5 grid gap-2.5">
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-sm font-bold text-ink"
            >
              Demander un devis
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="flex items-center justify-center gap-2 rounded-xl border border-line bg-cream px-5 py-3.5 text-sm font-semibold text-ink"
            >
              <Phone className="h-4 w-4 text-brand-deep" aria-hidden="true" />
              {COMPANY_INFO.phone}
            </a>
            <a
              href={getWhatsAppLink(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3.5 text-sm font-semibold text-emerald-800"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Écrire sur WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
