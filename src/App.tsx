/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { TrustBar } from './components/TrustBar.tsx';
import { AboutSection } from './components/AboutSection.tsx';
import { DomainsSection } from './components/DomainsSection.tsx';
import { OffersSection } from './components/OffersSection.tsx';
import { SecuritySection } from './components/SecuritySection.tsx';
import { MethodSection } from './components/MethodSection.tsx';
import { PricingSection } from './components/PricingSection.tsx';
import { FaqSection } from './components/FaqSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { FinalCta } from './components/FinalCta.tsx';
import { Footer } from './components/Footer.tsx';
import { LegalPage } from './components/LegalPage.tsx';
import { FloatingWhatsApp } from './components/FloatingWhatsApp.tsx';
import { StatsSection } from './components/StatsSection.tsx';
import { PortfolioSection } from './components/PortfolioSection.tsx';
import { BlogSection } from './components/BlogSection.tsx';
import { TeamSection } from './components/TeamSection.tsx';
import { TestimonialsSection } from './components/TestimonialsSection.tsx';

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  if (pathname === '/mentions-legales') {
    return <LegalPage />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-ink selection:bg-brand selection:text-ink">
      <a
        href="#accueil"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Aller au contenu
      </a>

      <Header />

      <main className="flex-1">
        <Hero />
        <TrustBar />
        <AboutSection />
        <TeamSection />
        <DomainsSection />
        <FinalCta />
        <StatsSection />
        <PortfolioSection />
        <TestimonialsSection />
        <MethodSection />
        <OffersSection />
        <SecuritySection />
        <PricingSection />
        <BlogSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />

      <FloatingWhatsApp />
    </div>
  );
}
