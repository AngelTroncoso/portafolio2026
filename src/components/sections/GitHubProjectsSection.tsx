"use client";

import React, { useMemo, useState } from "react";
import { Code2, ExternalLink, FolderGit2, Globe } from "lucide-react";
import {
  GITHUB_PROJECTS,
  type ProjectCategory,
} from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const CATEGORIES: ProjectCategory[] = [
  "Todos",
  "IA & Agentes",
  "Data Science & ML",
  "BI & Finanzas",
  "Espacial & 3D",
];

export function GitHubProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("Todos");

  const filtered = useMemo(() => {
    if (selectedCategory === "Todos") return GITHUB_PROJECTS;
    return GITHUB_PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="github" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute top-1/3 left-0 h-[420px] w-[420px] rounded-full bg-cyan-500/8 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-3">
            <Badge variant="cyan">
              <FolderGit2 className="h-3 w-3" />
              GitHub · @AngelTroncoso (328 Repositorios Públicos)
            </Badge>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Sistemas Agénticos, Machine Learning & Aplicaciones Live
            </h2>
            <p className="text-base leading-relaxed text-slate-300">
              Selección curada de proyectos propios, colaboraciones (No-Country, AI
              Tinkerers) y despliegues productivos en Vercel que abarcan desde analítica
              predictiva en Python hasta plataformas geoespaciales y multiagentes.
            </p>
          </div>

          <Button
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="md"
          >
            Ver los 328 repositorios
            <ExternalLink className="h-4 w-4" />
          </Button>
        </ScrollReveal>

        {/* Category Filter */}
        <div className="mt-10 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl border px-4 py-2 font-mono text-xs transition-all cursor-pointer ${
                  active
                    ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-200 shadow-[0_0_20px_-6px_rgba(34,211,238,0.45)]"
                    : "border-white/10 bg-white/5 text-slate-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <GlassCard
              key={project.id}
              accent={project.featured ? "cyan" : "violet"}
              className="flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge
                    variant={
                      project.category === "IA & Agentes"
                        ? "violet"
                        : project.category === "BI & Finanzas"
                          ? "emerald"
                          : project.category === "Espacial & 3D"
                            ? "cyan"
                            : "amber"
                    }
                  >
                    {project.category}
                  </Badge>
                  <span className="font-mono text-[11px] text-slate-400">
                    {project.language}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {project.name}
                  </h3>
                  <p className="font-mono text-xs text-cyan-300/90">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-slate-200 hover:text-cyan-300 transition-colors"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    Código GitHub
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-300 hover:text-emerald-200 transition-colors"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Demo Live
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
