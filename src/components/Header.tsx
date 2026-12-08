import React, { useEffect, useRef, useState } from 'react';
import { Logo } from './Logo.tsx';
import { COMPANY_INFO, WHATSAPP_MESSAGES, getWhatsAppLink } from '../data/content.ts';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#a-propos' },
  { label: 'Expertises', href: '#expertises' },
  { label: 'Offres', href: '#offres' },
  { label: 'Tarifs', href: '#tarifs' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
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

  const quoteUrl = getWhatsAppLink(WHATSAPP_MESSAGES.general);
  const lightHeader = isScrolled || menuOpen;

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:px-5">
      <div
        className={`mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 rounded-2xl border px-3 backdrop-blur-xl transition-all duration-300 sm:px-5 ${
          lightHeader
            ? 'border-line/80 bg-cream/95 shadow-[0_12px_32px_-18px_rgba(8,25,42,0.35)]'
            : 'border-white/10 bg-ink/85 shadow-[0_12px_32px_-18px_rgba(0,0,0,0.65)]'
        }`}
      >
        <a
          href="#accueil"
            className="flex shrink-0 items-center gap-3"
            aria-label="NeyvStore — retour à l'accueil"
          >
            <Logo variant={lightHeader ? 'dark' : 'light'} size="md" />
          </a>

          <nav aria-label="Navigation principale" className="hidden items-center gap-6 lg:flex xl:gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`group relative whitespace-nowrap py-2 text-[13.5px] font-medium transition-colors ${
                  lightHeader ? 'text-ink/70 hover:text-ink' : 'text-white/75 hover:text-white'
                }`}
              >
                {link.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className={`hidden items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-semibold transition-colors xl:flex ${
                lightHeader
                  ? 'text-ink/75 hover:bg-white/60 hover:text-ink'
                  : 'text-white/75 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Phone className="h-4 w-4 text-brand" aria-hidden="true" />
              {COMPANY_INFO.phoneDisplay}
            </a>

            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-2 whitespace-nowrap rounded-full bg-brand-deep px-5 py-3 text-[12.5px] font-semibold text-white shadow-sm transition-all hover:bg-brand-deeper sm:inline-flex"
            >
              Devis gratuit
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>

            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-deep px-4 py-2.5 text-[12px] font-semibold text-white sm:hidden"
            >
              Devis
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
                lightHeader
                  ? 'border-line bg-white/60 text-ink'
                  : 'border-white/15 bg-white/5 text-white'
              }`}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="absolute inset-x-3 top-[calc(100%+0.6rem)] flex max-h-[calc(100dvh-6rem)] min-h-[calc(100dvh-14rem)] flex-col overflow-y-auto rounded-3xl border border-line/80 bg-cream px-5 pb-8 pt-5 shadow-[0_30px_70px_-30px_rgba(8,25,42,0.45)] backdrop-blur-xl sm:inset-x-5 lg:hidden"
        >
          <nav aria-label="Navigation mobile" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-line/70 py-4 font-display text-lg font-semibold text-ink"
              >
                {link.label}
                <ArrowUpRight className="h-4 w-4 text-brand" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="mt-6 grid gap-3">
            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-brand-deep px-5 py-3.5 text-sm font-semibold text-white"
            >
              Demander un devis gratuit
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`tel:${COMPANY_INFO.phoneRaw}`}
              className="flex items-center justify-center gap-2 rounded-full border border-line bg-white px-5 py-3.5 text-sm font-semibold text-ink"
            >
              <Phone className="h-4 w-4 text-brand" aria-hidden="true" />
              {COMPANY_INFO.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
