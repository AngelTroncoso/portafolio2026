"use client";

import React, { useEffect, useState } from "react";
import { BarChart3, ExternalLink, Eye, X } from "lucide-react";
import { POWERBI_REPORTS, type PowerBIReport } from "@/data/powerbi";
import { PROFILE } from "@/data/profile";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

export function PowerBISection() {
  const [activeReport, setActiveReport] = useState<PowerBIReport | null>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (!activeReport) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveReport(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeReport]);

  const visibleReports = showAll
    ? POWERBI_REPORTS
    : POWERBI_REPORTS.slice(0, 12);

  return (
    <section id="powerbi" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-3">
            <Badge variant="emerald">
              <BarChart3 className="h-3 w-3" />
              Observatorio Power BI · {POWERBI_REPORTS.length} Tableros Publicados
            </Badge>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Business Intelligence de Impacto Ejecutivo
            </h2>
            <p className="text-base leading-relaxed text-slate-300">
              Todos los tableros de{" "}
              <span className="text-cyan-300">Business Analytics Pro</span>{" "}
              compilados con carga inteligente bajo demanda para mantener la velocidad
              del sitio por debajo de 1.5 segundos. Haz clic en cualquier tablero para
              inspeccionarlo en vivo.
            </p>
          </div>

          <Button
            href={`${PROFILE.links.businessAnalyticsPro}portafolio.html`}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="md"
          >
            Galería original Power BI
            <ExternalLink className="h-4 w-4" />
          </Button>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleReports.map((report) => (
            <GlassCard
              key={report.id}
              accent="emerald"
              className="flex flex-col justify-between gap-4 p-5"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-emerald-300">
                    {report.indexLabel}
                  </span>
                  <Badge variant="neutral">{report.collection}</Badge>
                </div>
                <h3 className="font-display text-base font-semibold text-white">
                  {report.title}
                </h3>
                <p className="text-xs text-slate-400">
                  Reporte interactivo DAX & Power Query publicado en Power BI Service.
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                <button
                  type="button"
                  onClick={() => setActiveReport(report)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-400/10 px-3 py-1.5 font-mono text-xs font-medium text-emerald-200 transition-colors hover:bg-emerald-400/20 cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Vista Interactiva
                </button>
                <a
                  href={report.embedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-slate-400 hover:text-cyan-300"
                  aria-label={`Abrir ${report.title} en nueva pestaña`}
                >
                  Abrir <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Button
            variant="secondary"
            size="md"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll
              ? "Mostrar selección principal (12)"
              : `Desplegar los ${POWERBI_REPORTS.length} tableros Power BI`}
          </Button>
        </div>
      </div>

      {/* On-demand Live Power BI Iframe Modal */}
      {activeReport && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeReport.title}
          onClick={() => setActiveReport(null)}
        >
          <div
            className="glass-panel flex h-[84vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-cyan-400/30 bg-cosmos-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <Badge variant="emerald">{activeReport.indexLabel}</Badge>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {activeReport.title}
                  </h3>
                  <p className="font-mono text-xs text-slate-400">
                    {activeReport.collection}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={activeReport.embedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-200 hover:text-cyan-300"
                >
                  Pantalla completa <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveReport(null)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
                  aria-label="Cerrar vista previa"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-slate-950">
              <iframe
                title={activeReport.title}
                src={activeReport.embedUrl}
                className="h-full w-full border-0"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
