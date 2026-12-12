"use client";

import React from "react";
import { Briefcase, GraduationCap, Layers } from "lucide-react";
import {
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_PILLARS,
} from "@/data/profile";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";

export function ExperienceSection() {
  return (
    <section id="experiencia" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-3xl space-y-3">
          <Badge variant="cyan">Perfil & Trayectoria 2015 – 2026</Badge>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Criterio Financiero + Ingeniería de Datos & IA
          </h2>
          <p className="text-base leading-relaxed text-slate-300">
            {PROFILE.summary}
          </p>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Timeline of 5 verified roles */}
          <div className="space-y-5 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300">
              <Briefcase className="h-4 w-4" />
              Experiencia Profesional Verificada
            </div>

            <div className="relative space-y-5 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-gradient-to-b before:from-cyan-400/70 before:via-violet-500/40 before:to-transparent">
              {EXPERIENCES.map((exp, idx) => (
                <ScrollReveal key={exp.id} delay={idx * 0.05} className="relative pl-10">
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 left-[9px] h-3.5 w-3.5 rounded-full border-2 ${
                      idx === 0
                        ? "border-cyan-300 bg-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.85)]"
                        : "border-slate-500 bg-cosmos-950"
                    }`}
                  />
                  <GlassCard accent={idx === 0 ? "cyan" : "neutral"}>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-cyan-300">
                          {exp.company} ·{" "}
                          <span className="text-slate-400">{exp.location}</span>
                        </p>
                      </div>
                      <Badge variant={idx === 0 ? "cyan" : "neutral"}>
                        {exp.period}
                      </Badge>
                    </div>

                    <p className="mt-2 font-mono text-[11px] uppercase tracking-wider text-violet-300/90">
                      {exp.focusTag}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                      {exp.highlights.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Right column: Skill Pillars + Academic Background */}
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-violet-300">
                <Layers className="h-4 w-4" />
                Matriz de Competencias Técnicas
              </div>

              <StaggerContainer className="grid grid-cols-1 gap-4">
                {SKILL_PILLARS.map((pillar) => (
                  <StaggerItem key={pillar.id}>
                    <GlassCard accent={pillar.accent} className="p-5">
                      <h3 className="font-display text-base font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-slate-400">{pillar.subtitle}</p>
                      <ul className="mt-3 grid grid-cols-1 gap-1.5 text-xs text-slate-200">
                        {pillar.items.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span className="h-1 w-1 rounded-full bg-cyan-400" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
                <GraduationCap className="h-4 w-4" />
                Formación Académica
              </div>

              <div className="space-y-3">
                {EDUCATION.map((edu) => (
                  <GlassCard key={edu.degree} accent="emerald" className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-white">
                        {edu.degree}
                      </h3>
                      <Badge variant="emerald">{edu.period}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-cyan-200">{edu.institution}</p>
                    <p className="mt-1 text-xs text-slate-400">{edu.status}</p>
                  </GlassCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
