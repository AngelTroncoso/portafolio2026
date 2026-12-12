"use client";

import React from "react";
import { Award, ExternalLink } from "lucide-react";
import { CERTIFICATIONS } from "@/data/profile";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";

const CATEGORY_ACCENT: Record<
  (typeof CERTIFICATIONS)[number]["category"],
  "cyan" | "amber" | "violet" | "emerald"
> = {
  "Data & BI": "cyan",
  "AI & LLMs": "amber",
  Metodologías: "emerald",
  "Comunidad & Hackathons": "violet",
};

export function CertificationsSection() {
  return (
    <section id="credenciales" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-3xl space-y-3">
          <Badge variant="violet">
            <Award className="h-3 w-3" />
            Credenciales, Cursos & Hackathons
          </Badge>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Formación Continua & Comunidad AI
          </h2>
          <p className="text-base leading-relaxed text-slate-300">
            Especialización académica y técnica en Business Analytics, Machine
            Learning, Prompt Engineering, Scrum y participación activa en hackathons
            internacionales de IA.
          </p>
        </ScrollReveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert) => {
            const accent = CATEGORY_ACCENT[cert.category];
            return (
              <StaggerItem key={cert.title}>
                <GlassCard
                  accent={accent}
                  className="flex h-full flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={accent}>{cert.category}</Badge>
                      <span className="font-mono text-xs text-slate-400">
                        {cert.year}
                      </span>
                    </div>

                    <h3 className="font-display text-base font-semibold leading-snug text-white">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-xs text-cyan-300">
                      {cert.issuer}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-300">
                      {cert.details}
                    </p>
                  </div>

                  {cert.url && (
                    <div className="border-t border-white/10 pt-3">
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
                      >
                        {cert.urlLabel ?? "Ver credencial"}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </GlassCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
