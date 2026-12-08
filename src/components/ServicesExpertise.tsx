import React, { useState } from 'react';
import { SERVICES_EXPERTISE, getWhatsAppLink, WHATSAPP_MESSAGES } from '../data/content.ts';
import { ArrowUpRight, Check, ChevronRight, Server, Wifi, Network, ShieldCheck, MonitorCheck } from 'lucide-react';

export const ServicesExpertise: React.FC = () => {
  const [selectedService, setSelectedService] = useState<number>(0);

  const getServiceIcon = (num: string) => {
    switch (num) {
      case '01':
        return <Server className="w-5 h-5 text-[#E8722A]" />;
      case '02':
        return <Wifi className="w-5 h-5 text-[#E8722A]" />;
      case '03':
        return <Network className="w-5 h-5 text-[#E8722A]" />;
      case '04':
        return <ShieldCheck className="w-5 h-5 text-[#E8722A]" />;
      case '05':
        return <MonitorCheck className="w-5 h-5 text-[#E8722A]" />;
      default:
        return null;
    }
  };

  const getServiceWhatsAppMsg = (num: string) => {
    switch (num) {
      case '01':
        return WHATSAPP_MESSAGES.maintenance;
      case '02':
      case '03':
        return WHATSAPP_MESSAGES.reseau;
      case '04':
        return WHATSAPP_MESSAGES.securite;
      case '05':
        return WHATSAPP_MESSAGES.siteWeb;
      default:
        return WHATSAPP_MESSAGES.general;
    }
  };

  const current = SERVICES_EXPERTISE[selectedService];

  return (
    <section id="services" className="py-24 relative border-b border-[#D8E1E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs font-bold uppercase tracking-wider text-[#E8722A] mb-2 font-mono flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E8722A]" />
            <span>Compétences & domaines d'intervention</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#101D2D] uppercase tracking-tight">
            Nos Expertises Techniques
          </h2>
          <p className="mt-3 text-base text-[#4B5C6E] leading-relaxed">
            De l'ingénierie physique des câbles et baies de brassage aux systèmes avancés de contrôle biométrique et de vidéosurveillance IP.
          </p>
        </div>

        {/* Master Editorial Layout: Interactive Service Navigator & Rich Technical Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Numbered Editorial Index */}
          <div className="lg:col-span-5 flex flex-col space-y-2.5">
            {SERVICES_EXPERTISE.map((svc, index) => {
              const isSelected = selectedService === index;
              return (
                <button
                  key={svc.num}
                  type="button"
                  onClick={() => setSelectedService(index)}
                  className={`text-left p-5 rounded-2xl border transition-all duration-200 flex items-start justify-between group ${
                    isSelected
                      ? 'border-[#12263F] bg-[#12263F] text-white shadow-md'
                      : 'tech-card text-[#101D2D] hover:border-[#12263F]/30'
                  }`}
                  aria-selected={isSelected}
                  role="tab"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`text-sm font-bold font-mono ${
                        isSelected ? 'text-[#E8722A]' : 'text-[#738394] group-hover:text-[#12263F]'
                      }`}
                    >
                      {svc.num}
                    </span>
                    <div>
                      <h3
                        className={`text-base font-extrabold uppercase tracking-tight ${
                          isSelected ? 'text-white' : 'text-[#101D2D]'
                        }`}
                      >
                        {svc.title}
                      </h3>
                      <p
                        className={`text-xs mt-1 line-clamp-1 ${
                          isSelected ? 'text-[#CBD5E1]' : 'text-[#4B5C6E]'
                        }`}
                      >
                        {svc.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-1">
                    <ChevronRight
                      className={`w-5 h-5 transition-transform ${
                        isSelected
                          ? 'text-[#E8722A] translate-x-1'
                          : 'text-slate-400 group-hover:translate-x-0.5'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Editorial Showcase with Technical Specs */}
          <div className="lg:col-span-7 tech-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-white border border-[#E2E8F0] rounded-xl shadow-xs">
                  {getServiceIcon(current.num)}
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-[#E8722A] uppercase">
                    Expertise {current.num} · {current.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#101D2D] uppercase tracking-tight">
                    {current.title}
                  </h3>
                </div>
              </div>
            </div>

            <p className="mt-4 text-base font-bold text-[#101D2D]">
              {current.subtitle}
            </p>
            <p className="mt-1 text-sm text-[#4B5C6E] leading-relaxed">
              {current.description}
            </p>

            {/* Contextual Visual Showcase depending on selected service */}
            {(current.num === '02' || current.num === '03') && (
              <div className="mt-5 rounded-xl overflow-hidden border border-[#E2E8F0] relative aspect-[16/8]">
                <img
                  src="/src/assets/images/network_rack_cabling_1790970218382.jpg"
                  alt="Câblage structuré et baie de brassage NeyvStore"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 left-2 bg-[#0B1829]/80 backdrop-blur-xs text-white text-[11px] font-mono px-2 py-0.5 rounded">
                  Baies 9U à 42U · Câblage Cat6 certifié
                </div>
              </div>
            )}

            {current.num === '04' && (
              <div className="mt-5 rounded-xl overflow-hidden border border-[#E2E8F0] relative aspect-[16/8]">
                <img
                  src="/src/assets/images/security_surveillance_system_1790970206723.jpg"
                  alt="Installation de caméra de vidéosurveillance IP NeyvStore"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 left-2 bg-[#0B1829]/80 backdrop-blur-xs text-white text-[11px] font-mono px-2 py-0.5 rounded">
                  Caméras IP haute résolution & Contrôle d'accès biométrique
                </div>
              </div>
            )}

            {/* Granular Specification Items */}
            <div className="mt-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#101D2D] mb-3">
                Prestations & compétences incluses :
              </h4>
              <div className="grid grid-cols-1 gap-2.5">
                {current.details.map((detail) => (
                  <div
                    key={detail}
                    className="flex items-start gap-3 p-3 bg-white/80 border border-[#E2E8F0] rounded-xl text-xs sm:text-sm text-[#334658]"
                  >
                    <span className="w-4 h-4 rounded-full bg-[#FDF3ED] text-[#E8722A] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span className="leading-snug">{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Action */}
            <div className="mt-8 pt-5 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <span className="text-xs text-[#4B5C6E]">
                Besoin d'un déploiement ou d'un conseil technique ?
              </span>
              <a
                href={getWhatsAppLink(getServiceWhatsAppMsg(current.num))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#E8722A] hover:bg-[#D6621B] rounded-md transition-colors whitespace-nowrap shadow-xs"
              >
                <span>Échanger sur ce service</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
