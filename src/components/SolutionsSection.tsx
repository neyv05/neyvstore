import React from 'react';
import { SOLUTIONS, getWhatsAppLink } from '../data/content.ts';
import { ArrowUpRight, Check, ShieldAlert, Cpu, Laptop, Globe, Info } from 'lucide-react';

export const SolutionsSection: React.FC = () => {
  const getIcon = (id: string) => {
    switch (id) {
      case 'diagnostic':
        return <Cpu className="w-5 h-5 text-[#E8722A]" />;
      case 'care':
        return <Laptop className="w-5 h-5 text-white" />;
      case 'security':
        return <ShieldAlert className="w-5 h-5 text-[#E8722A]" />;
      case 'digital':
        return <Globe className="w-5 h-5 text-[#12263F]" />;
      default:
        return null;
    }
  };

  return (
    <section id="solutions" className="py-24 relative border-b border-[#D8E1E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-bold uppercase tracking-wider text-[#E8722A] mb-2 font-mono flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E8722A]" />
            <span>Offres commerciales structurées</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#101D2D] uppercase tracking-tight">
            Des solutions pensées pour votre environnement
          </h2>
          <p className="mt-3 text-base text-[#4B5C6E] leading-relaxed">
            Chaque offre répond à un palier précis de votre infrastructure : de l'audit initial préventif aux contrats d'infogérance mensuels et à la sécurisation complète de vos locaux.
          </p>
        </div>

        {/* Editorial Grid with Asymmetric Hierarchy */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Solution 1: NEYVSTORE DIAGNOSTIC */}
          <div className="tech-card rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E1E6EB]">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#FDF3ED] rounded-md">
                    {getIcon('diagnostic')}
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase text-[#536476] tracking-wider block">
                      {SOLUTIONS[0].tag}
                    </span>
                    <h3 className="text-xl font-extrabold text-[#12263F] uppercase">
                      {SOLUTIONS[0].title}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm text-[#435467] leading-relaxed">
                {SOLUTIONS[0].description}
              </p>

              {/* Scope Checklist */}
              <div className="mt-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#12263F] block mb-3">
                  Périmètre de l'audit :
                </span>
                <ul className="space-y-2.5">
                  {SOLUTIONS[0].scope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334658]">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#FDF3ED] text-[#E8722A] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Deliverable Box */}
              <div className="mt-6 p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                <span className="text-xs font-semibold text-[#536476] block mb-0.5">
                  Livrable remis :
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#12263F]">
                  {SOLUTIONS[0].deliverable}
                </span>
              </div>
            </div>

            {/* Bottom Price & CTA */}
            <div className="mt-8 pt-5 border-t border-[#E1E6EB] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <span className="text-xs text-[#738394] block">Tarif</span>
                <span className="text-xl font-extrabold text-[#12263F] tabular-nums font-mono">
                  {SOLUTIONS[0].price}
                </span>
              </div>
              <a
                href={getWhatsAppLink(SOLUTIONS[0].whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#E8722A] hover:bg-[#D6621B] rounded-md transition-colors whitespace-nowrap shadow-xs"
              >
                <span>{SOLUTIONS[0].ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Solution 2: NEYVSTORE CARE (Structured in Solid Navy) */}
          <div className="bg-[#12263F] border border-[#23426A] rounded-2xl p-7 text-white flex flex-col justify-between shadow-md">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#23426A]">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#E8722A] rounded-md">
                    {getIcon('care')}
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase text-[#94A3B8] tracking-wider block">
                      {SOLUTIONS[1].tag}
                    </span>
                    <h3 className="text-xl font-extrabold text-white uppercase">
                      {SOLUTIONS[1].title}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm text-[#CBD5E1] leading-relaxed">
                {SOLUTIONS[1].description}
              </p>

              {/* Confirmed Tiers from brief (Essential, Business, Premium) */}
              <div className="mt-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8] block mb-2">
                  Niveaux de contrat :
                </span>
                <div className="flex items-center gap-2">
                  {SOLUTIONS[1].tiers?.map((tier) => (
                    <span
                      key={tier}
                      className="px-3 py-1 bg-[#1A3353] border border-[#2B4B75] rounded text-xs font-bold text-white uppercase tracking-wider"
                    >
                      {tier}
                    </span>
                  ))}
                </div>
              </div>

              {/* Confirmed Services in Brief */}
              <div className="mt-6">
                <span className="text-xs font-bold uppercase tracking-wider text-white block mb-3">
                  Prestations incluses dans le contrat :
                </span>
                <ul className="space-y-2.5">
                  {SOLUTIONS[1].scope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E2E8F0]">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#E8722A]/20 text-[#E8722A] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Deliverable Box */}
              <div className="mt-6 p-3.5 bg-[#0B1829] border border-[#23426A] rounded-lg">
                <span className="text-xs font-semibold text-[#94A3B8] block mb-0.5">
                  Engagement :
                </span>
                <span className="text-xs sm:text-sm font-bold text-white">
                  {SOLUTIONS[1].deliverable}
                </span>
              </div>
            </div>

            {/* Bottom Price & CTA */}
            <div className="mt-8 pt-5 border-t border-[#23426A] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <span className="text-xs text-[#94A3B8] block">Tarif mensuel</span>
                <span className="text-xl font-extrabold text-white tabular-nums font-mono">
                  {SOLUTIONS[1].price}
                </span>
              </div>
              <a
                href={getWhatsAppLink(SOLUTIONS[1].whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#E8722A] hover:bg-[#D6621B] rounded-md transition-colors whitespace-nowrap shadow-xs"
              >
                <span>{SOLUTIONS[1].ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Solution 3: NEYVSTORE SECURITY */}
          <div className="tech-card rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E1E6EB]">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#FDF3ED] rounded-md">
                    {getIcon('security')}
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase text-[#536476] tracking-wider block">
                      {SOLUTIONS[2].tag}
                    </span>
                    <h3 className="text-xl font-extrabold text-[#12263F] uppercase">
                      {SOLUTIONS[2].title}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm text-[#435467] leading-relaxed">
                {SOLUTIONS[2].description}
              </p>

              {/* Scope Checklist */}
              <div className="mt-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#12263F] block mb-3">
                  Composants de la solution :
                </span>
                <ul className="space-y-2.5">
                  {SOLUTIONS[2].scope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334658]">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#FDF3ED] text-[#E8722A] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Official Terms & Notes strictly from brief */}
              <div className="mt-6 p-3.5 bg-[#FFF7ED] border border-[#FDBA74]/40 rounded-lg">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#9A3412] mb-1.5">
                  <Info className="w-3.5 h-3.5" />
                  <span>Conditions d'intervention :</span>
                </div>
                <ul className="space-y-1 text-xs text-[#7C2D12]">
                  {SOLUTIONS[2].notes?.map((note) => (
                    <li key={note} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E8722A]" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Price & CTA */}
            <div className="mt-8 pt-5 border-t border-[#E1E6EB] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <span className="text-xs text-[#738394] block">Modalité</span>
                <span className="text-lg font-extrabold text-[#12263F]">
                  {SOLUTIONS[2].price}
                </span>
              </div>
              <a
                href={getWhatsAppLink(SOLUTIONS[2].whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#E8722A] hover:bg-[#D6621B] rounded-md transition-colors whitespace-nowrap shadow-xs"
              >
                <span>{SOLUTIONS[2].ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Solution 4: NEYVSTORE DIGITAL */}
          <div className="tech-card rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E1E6EB]">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-[#E2E8F0] rounded-md">
                    {getIcon('digital')}
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase text-[#536476] tracking-wider block">
                      {SOLUTIONS[3].tag}
                    </span>
                    <h3 className="text-xl font-extrabold text-[#12263F] uppercase">
                      {SOLUTIONS[3].title}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm text-[#435467] leading-relaxed">
                {SOLUTIONS[3].description}
              </p>

              {/* Scope Checklist */}
              <div className="mt-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#12263F] block mb-3">
                  Inclus dans l'offre web :
                </span>
                <ul className="space-y-2.5">
                  {SOLUTIONS[3].scope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334658]">
                      <span className="mt-0.5 w-4 h-4 rounded-full bg-[#E2E8F0] text-[#12263F] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Deliverable Box */}
              <div className="mt-6 p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg">
                <span className="text-xs font-semibold text-[#536476] block mb-0.5">
                  Livrable :
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#12263F]">
                  {SOLUTIONS[3].deliverable}
                </span>
              </div>
            </div>

            {/* Bottom Price & CTA */}
            <div className="mt-8 pt-5 border-t border-[#E1E6EB] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <span className="text-xs text-[#738394] block">Tarif</span>
                <span className="text-xl font-extrabold text-[#12263F] tabular-nums font-mono">
                  {SOLUTIONS[3].price}
                </span>
              </div>
              <a
                href={getWhatsAppLink(SOLUTIONS[3].whatsappMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#12263F] bg-[#F3F5F6] border border-[#CBD5E1] hover:bg-[#E2E8F0] rounded-md transition-colors whitespace-nowrap"
              >
                <span>{SOLUTIONS[3].ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
