import React, { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, WHATSAPP_MESSAGES } from '../data/content.ts';
import { Reveal } from './Reveal.tsx';

const SERVICES = [
  'Diagnostic informatique',
  'Contrat Neyvstore Care',
  'Réseau & Wi-Fi',
  'Vidéosurveillance IP',
  'Site web & digital',
  'Autre demande',
];

const STRUCTURES = [
  'PME / Entreprise',
  'Commerce',
  'Bureau / Cabinet',
  'École',
  'Résidence',
];

export const ContactSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  const [structure, setStructure] = useState(STRUCTURES[0]);
  const [clientName, setClientName] = useState('');
  const [notes, setNotes] = useState('');

  const message = (() => {
    let base = 'Bonjour NeyvStore, ';
    if (clientName.trim()) {
      base += `je suis ${clientName.trim()} (${structure}). `;
    } else {
      base += `je vous contacte pour une structure de type ${structure}. `;
    }
    base += `Je souhaite obtenir un devis ou une intervention concernant : ${selectedService}.`;
    if (notes.trim()) {
      base += ` Précisions : ${notes.trim()}.`;
    }
    return base;
  })();

  const whatsappUrl = `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;

  return (
    <section id="contact" className="bg-cream pt-6 pb-12 lg:pt-8 lg:pb-16">
      <Reveal className="container-page">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-ink text-white shadow-[0_40px_90px_-50px_rgba(8,25,42,0.7)] lg:rounded-[2.75rem]">
          <div
            className="pointer-events-none absolute inset-0 dot-grid-dark opacity-30 [mask-image:radial-gradient(ellipse_at_15%_10%,black,transparent_65%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/20 blur-[100px]"
            aria-hidden="true"
          />

          <div className="relative grid lg:grid-cols-12">
            {/* Coordonnées */}
            <div className="p-7 sm:p-10 lg:col-span-5 lg:p-12">
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand">
                <span className="h-px w-8 bg-brand" aria-hidden="true" />
                Travaillons ensemble
              </div>

              <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.12] text-white sm:text-4xl">
                Parlons de votre situation.
              </h2>
              <p className="mt-4 max-w-md text-[14px] leading-[1.75] text-white/60">
                Que vous ayez besoin d'un diagnostic, d'un devis ou simplement d'un premier échange
                pour comprendre où vous en êtes, nous sommes disponibles pour en discuter — sans
                engagement de votre part.
              </p>

              <div className="mt-8 space-y-2.5">
                <a
                  href={`tel:${COMPANY_INFO.phoneRaw}`}
                  className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 transition-colors hover:border-brand/60"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand">
                    <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60">
                      Téléphone / WhatsApp Business
                    </p>
                    <p className="mt-0.5 text-[14px] font-semibold text-white">{COMPANY_INFO.phone}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/30 transition-colors group-hover:text-brand" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="group flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 transition-colors hover:border-brand/60"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand">
                    <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60">
                      E-mail
                    </p>
                    <p className="mt-0.5 truncate text-[14px] font-semibold text-white">{COMPANY_INFO.email}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/30 transition-colors group-hover:text-brand" aria-hidden="true" />
                </a>

                <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand">
                    <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/60">
                      Zone d'intervention
                    </p>
                    <p className="mt-0.5 text-[14px] font-semibold text-white">{COMPANY_INFO.zone}</p>
                  </div>
                </div>
              </div>

              <blockquote className="mt-8 border-l-2 border-brand/70 pl-4 text-[12px] leading-relaxed text-white/60">
                Un interlocuteur unique, une solution pensée pour votre activité, et une relation qui
                continue bien après l'installation.
              </blockquote>
            </div>

            {/* Formulaire */}
            <div className="p-3 sm:p-4 lg:col-span-7 lg:pl-0">
              <div className="h-full rounded-[1.75rem] bg-cream p-6 text-ink sm:p-8">
                <div className="border-b border-line pb-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-deep">
                    Préparer votre demande
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-ink sm:text-2xl">
                    Demander une intervention ou un chiffrage
                  </h3>
                  <p className="mt-2 text-[12px] leading-relaxed text-muted">
                    Sélectionnez votre besoin : votre message sera formaté puis transmis via WhatsApp.
                  </p>
                </div>

                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
                  }}
                  className="mt-5 space-y-5"
                >
                  <fieldset>
                    <legend className="mb-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink/70">
                      Service souhaité
                    </legend>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {SERVICES.map((service) => {
                        const active = service === selectedService;
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => setSelectedService(service)}
                            aria-pressed={active}
                            className={`rounded-xl border px-3 py-2.5 text-left text-[11.5px] font-semibold leading-tight transition-all ${
                              active
                                ? 'border-brand-deep bg-brand-deep text-white shadow-sm'
                                : 'border-line bg-white text-ink/70 hover:border-brand/40 hover:text-ink'
                            }`}
                          >
                            {service}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend className="mb-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink/70">
                      Type de structure
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {STRUCTURES.map((item) => {
                        const active = item === structure;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setStructure(item)}
                            aria-pressed={active}
                            className={`rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${
                              active
                                ? 'border-ink bg-ink text-white'
                                : 'border-line bg-white text-ink/60 hover:border-ink/30'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="client-name" className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink/70">
                        Nom ou raison sociale
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        value={clientName}
                        onChange={(event) => setClientName(event.target.value)}
                        placeholder="Ex. Cabinet X / M. Diop"
                        className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[13px] text-ink placeholder:text-ink/30 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                      />
                    </div>
                    <div>
                      <label htmlFor="client-notes" className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink/70">
                        Précisions
                      </label>
                      <input
                        id="client-notes"
                        type="text"
                        value={notes}
                        onChange={(event) => setNotes(event.target.value)}
                        placeholder="Ex. 8 caméras + 10 postes"
                        className="w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[13px] text-ink placeholder:text-ink/30 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                      />
                    </div>
                  </div>

                  <div className="rounded-xl border border-line bg-white p-3.5">
                    <p className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Aperçu du message
                    </p>
                    <p aria-live="polite" className="mt-1.5 text-[10.5px] leading-relaxed text-ink/70">« {message} »</p>
                  </div>

                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <button
                      type="submit"
                      className="group inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 rounded-full bg-brand-deep px-5 text-[13px] font-semibold text-white shadow-[0_12px_25px_-12px_rgba(232,114,42,0.65)] transition-colors hover:bg-brand-deeper"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Envoyer ma demande via WhatsApp
                    </button>
                    <a
                      href={`tel:${COMPANY_INFO.phoneRaw}`}
                      className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-line bg-white px-5 text-[12.5px] font-semibold text-ink transition-colors hover:border-ink/25"
                    >
                      <Phone className="h-4 w-4 text-brand" aria-hidden="true" />
                      Appeler
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10.5px] text-muted">
                    <span className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      Sans engagement
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MessageCircle className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                      Réponse directe par un technicien
                    </span>
                    <a
                      href={`${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(WHATSAPP_MESSAGES.general)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-brand-deep underline underline-offset-2"
                    >
                      Ou écrire simplement
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};
