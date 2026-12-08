import React, { useState } from 'react';
import { COMPANY_INFO, WHATSAPP_MESSAGES } from '../data/content.ts';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const whatsappUrl = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(WHATSAPP_MESSAGES.general)}`;

  return (
    <aside
      aria-label="Assistance directe WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 sm:bottom-6 sm:right-6"
    >
      <span
        role="tooltip"
        className={`pointer-events-none hidden rounded-full border border-line bg-white px-3 py-1.5 text-[11px] font-semibold text-ink shadow-lg transition-all duration-200 sm:inline-block ${
          showTooltip ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0'
        }`}
      >
        Écrire sur WhatsApp
      </span>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onFocus={() => setShowTooltip(true)}
        onBlur={() => setShowTooltip(false)}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_-10px_rgba(37,211,102,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#1fbe5a]"
        aria-label={`Écrire sur WhatsApp à NeyvStore (${COMPANY_INFO.phone})`}
      >
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-20" aria-hidden="true" />
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </a>
    </aside>
  );
};
