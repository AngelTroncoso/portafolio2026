"use client";

import React, { useState } from "react";
import {
  Cloud,
  FileText,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ExternalLink,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { ContactModal } from "@/components/sections/ContactModal";

interface ContactSectionProps {
  onOpenCV: () => void;
}

export function ContactSection({ onOpenCV }: ContactSectionProps) {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <section id="contacto" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[360px] bg-gradient-to-t from-cyan-500/8 via-violet-500/5 to-transparent blur-2xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <GlassCard
            interactive={false}
            className="relative overflow-hidden rounded-3xl border border-cyan-400/25 bg-gradient-to-br from-cosmos-900/90 via-cosmos-900/80 to-slate-900/90 p-8 sm:p-12"
          >
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="space-y-5 lg:col-span-7">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="cyan">
                    <MapPin className="h-3 w-3" />
                    {PROFILE.location}
                  </Badge>
                  <Badge variant="emerald">
                    <Cloud className="h-3 w-3" />
                    GCP Always Free Architecture
                  </Badge>
                </div>

                <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                  Conectemos datos, IA y visión de negocio
                </h2>
                <p className="max-w-2xl text-base leading-relaxed text-slate-300">
                  {PROFILE.availability}. Disponible para roles en Data Analytics,
                  Business Intelligence, Machine Learning aplicado, Fine-Tuning de
                  modelos y consultoría estratégica.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    variant="primary"
                    size="lg"
                    glow
                    onClick={() => setContactOpen(true)}
                  >
                    <Mail className="h-4 w-4" />
                    Enviar Correo
                  </Button>
                  <Button
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="lg"
                  >
                    <MessageSquare className="h-4 w-4" />
                    WhatsApp Directo
                  </Button>
                  <Button variant="outline" size="lg" onClick={onOpenCV}>
                    <FileText className="h-4 w-4" />
                    Ver CV / PDF
                  </Button>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-2xl border border-white/10 bg-cosmos-950/70 p-5 space-y-3.5">
                  <p className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                    Canales Verificados
                  </p>

                  <button
                    type="button"
                    onClick={() => setContactOpen(true)}
                    className="flex w-full items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-left text-sm text-slate-200 hover:border-cyan-400/35 hover:text-cyan-200 transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 truncate">
                      <Mail className="h-4 w-4 shrink-0 text-cyan-300" />
                      <span className="truncate">{PROFILE.email}</span>
                    </span>
                    <Send className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                  </button>

                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-slate-200 hover:border-emerald-400/35 hover:text-emerald-200 transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-emerald-300" />
                      {PROFILE.phone}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500" />
                  </a>

                  <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-xs sm:grid-cols-3">
                    <a
                      href={PROFILE.links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/5 py-2.5 text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={PROFILE.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/5 py-2.5 text-slate-200 hover:border-violet-400/40 hover:text-violet-200"
                    >
                      GitHub
                    </a>
                    <a
                      href={PROFILE.links.huggingface}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/5 py-2.5 text-slate-200 hover:border-amber-400/40 hover:text-amber-200"
                    >
                      HuggingFace
                    </a>
                    <a
                      href={PROFILE.links.kaggle}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/5 py-2.5 text-slate-200 hover:border-sky-400/40 hover:text-sky-200"
                    >
                      Kaggle
                    </a>
                    <a
                      href={PROFILE.links.googleSkills}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/5 py-2.5 text-slate-200 hover:border-emerald-400/40 hover:text-emerald-200"
                    >
                      Google Skills
                    </a>
                    <a
                      href={PROFILE.links.businessAnalyticsPro}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/5 py-2.5 text-slate-200 hover:border-violet-400/40 hover:text-violet-200"
                    >
                      Power BI Web
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </ScrollReveal>
      </div>
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
    </section>
  );
}
