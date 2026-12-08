import React from 'react';
import { METHOD_STEPS, TRUST_PILLARS, WHATSAPP_MESSAGES, getWhatsAppLink } from '../data/content.ts';
import { Search, Compass, Wrench, Shield, ArrowRight, UserCheck, Target, Layers, MapPin } from 'lucide-react';

export const WhyNeyvStore: React.FC = () => {
  const getStepIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Search className="w-5 h-5 text-[#E8722A]" />;
      case 1:
        return <Compass className="w-5 h-5 text-[#E8722A]" />;
      case 2:
        return <Wrench className="w-5 h-5 text-[#E8722A]" />;
      case 3:
        return <Shield className="w-5 h-5 text-[#E8722A]" />;
      default:
        return null;
    }
  };

  const getPillarIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <UserCheck className="w-5 h-5 text-[#E8722A]" />;
      case 1:
        return <Target className="w-5 h-5 text-[#E8722A]" />;
      case 2:
        return <Layers className="w-5 h-5 text-[#E8722A]" />;
      case 3:
        return <MapPin className="w-5 h-5 text-[#E8722A]" />;
      default:
        return null;
    }
  };

  return (
    <section className="py-24 relative border-b border-[#D8E1E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-bold uppercase tracking-wider text-[#E8722A] mb-2 font-mono flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#E8722A]" />
            <span>Pourquoi choisir NeyvStore</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#101D2D] uppercase tracking-tight">
            Un partenaire technique direct & crédible
          </h2>
          <p className="mt-3 text-base text-[#4B5C6E] leading-relaxed">
            Nous construisons une relation de confiance basée sur la clarté technique, l'écoute de votre besoin réel et la maîtrise des contraintes opérationnelles à Dakar.
          </p>
        </div>

        {/* 4 Pillars of Trust from Official Brief */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {TRUST_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.id}
              className="tech-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#FDF3ED] flex items-center justify-center mb-4">
                  {getPillarIcon(idx)}
                </div>
                <h3 className="text-sm font-extrabold text-[#101D2D] uppercase tracking-tight">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#4B5C6E] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Method Subtitle Header */}
        <div className="max-w-3xl mb-8 pt-8 border-t border-[#E2E8F0]">
          <div className="text-xs font-mono font-bold text-[#E8722A] uppercase tracking-wider">
            Notre méthode d'intervention
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#101D2D] uppercase tracking-tight mt-1">
            Une démarche rigoureuse en 4 étapes
          </h3>
          <p className="text-xs sm:text-sm text-[#4B5C6E] mt-1">
            Chaque projet fait l'objet d'un suivi méthodique, du diagnostic initial au maintien opérationnel de vos installations.
          </p>
        </div>

        {/* 4-Step Process Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {METHOD_STEPS.map((step, idx) => (
            <div
              key={step.step}
              className="tech-card rounded-2xl p-6 relative flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E1E6EB]">
                  <span className="text-2xl font-black text-[#12263F]/20 font-mono">
                    {step.step}
                  </span>
                  <div className="p-2 bg-[#FDF3ED] rounded-xl">
                    {getStepIcon(idx)}
                  </div>
                </div>

                <div className="text-xs font-mono font-bold text-[#E8722A] uppercase tracking-wider">
                  {step.action}
                </div>
                <h4 className="text-base font-extrabold text-[#101D2D] uppercase mt-1">
                  {step.summary}
                </h4>

                <p className="mt-3 text-xs sm:text-sm text-[#4B5C6E] leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#F1F5F9] flex items-center text-xs font-semibold text-[#12263F]">
                <span>Étape {step.step} / 04</span>
              </div>
            </div>
          ))}
        </div>

        {/* Value Proposition Anchor */}
        <div className="mt-12 p-6 sm:p-8 bg-[#12263F] text-white rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-[#23426A]">
          <div className="max-w-2xl">
            <h4 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white font-['Archivo']">
              Un partenaire qui comprend vos contraintes locales
            </h4>
            <p className="mt-2 text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
              Que vous gériez un parc de postes, un commerce ou un siège administratif, notre équipe adapte les architectures aux réalités techniques de Dakar et ses environs.
            </p>
          </div>
          <a
            href={getWhatsAppLink(WHATSAPP_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#E8722A] hover:bg-[#D6621B] rounded-xl transition-colors whitespace-nowrap shadow-xs shrink-0 min-h-[44px]"
          >
            <span>Planifier un échange technique</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
