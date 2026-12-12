"use client";

import React, { useEffect } from "react";
import { Printer, X } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  SKILL_PILLARS,
} from "@/data/profile";
import { Button } from "@/components/ui/Button";

interface CVPrintModalProps {
  open: boolean;
  onClose: () => void;
}

export function CVPrintModal({ open, onClose }: CVPrintModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Currículum Vitae Ejecutivo"
      onClick={onClose}
    >
      <div
        className="print-only-sheet relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-cyan-400/30 bg-white text-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
          <div>
            <p className="font-display text-sm font-bold text-slate-900">
              Currículum Vitae Ejecutivo
            </p>
            <p className="text-xs text-slate-500">
              Listo para imprimir o guardar como PDF desde tu navegador
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={() => window.print()}
            >
              <Printer className="h-3.5 w-3.5" />
              Imprimir / PDF
            </Button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-600 hover:bg-slate-100 cursor-pointer"
              aria-label="Cerrar CV"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6 sm:p-10 space-y-6 text-sm leading-relaxed">
          {/* Header */}
          <header className="border-b border-slate-200 pb-4">
            <h1 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
              {PROFILE.fullName}
            </h1>
            <p className="mt-1 font-semibold text-sky-700">{PROFILE.headline}</p>
            <p className="mt-2 text-xs text-slate-600">
              {PROFILE.phone} · {PROFILE.email} · {PROFILE.location} · Modalidad
              híbrida en Santiago
            </p>
            <p className="mt-1 text-xs text-slate-600">
              LinkedIn: linkedin.com/in/angeltroncoso · GitHub:
              github.com/AngelTroncoso · Hugging Face:
              huggingface.co/AngelGabrielTroncoso · Kaggle:
              kaggle.com/angeltroncoso · Google Skills:
              skills.google/public_profiles/348d88c5-668d-4181-bffb-bf46d28251ce
            </p>
          </header>

          {/* Profile */}
          <section>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-800">
              Perfil Profesional
            </h2>
            <p className="mt-1.5 text-slate-700">{PROFILE.summary}</p>
          </section>

          {/* Skills */}
          <section>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-800">
              Competencias Técnicas
            </h2>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SKILL_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-lg border border-slate-200 bg-slate-50/70 p-3"
                >
                  <p className="font-semibold text-slate-900">{pillar.title}</p>
                  <p className="mt-1 text-xs text-slate-600">
                    {pillar.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-800">
              Experiencia Profesional
            </h2>
            <div className="mt-2 space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-slate-950">
                      {exp.role} · {exp.company}
                    </p>
                    <span className="font-mono text-xs text-slate-600">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs text-slate-700">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <section>
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-800">
                Formación Académica
              </h2>
              <ul className="mt-2 space-y-2 text-xs text-slate-700">
                {EDUCATION.map((edu) => (
                  <li key={edu.degree}>
                    <span className="font-semibold text-slate-900">
                      {edu.degree}
                    </span>{" "}
                    · {edu.institution} ({edu.period})
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-800">
                Certificaciones & Hackathons
              </h2>
              <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.title}>
                    <span className="font-semibold text-slate-900">
                      {c.issuer} ({c.year}):
                    </span>{" "}
                    {c.title}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
