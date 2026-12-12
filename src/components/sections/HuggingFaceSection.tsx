"use client";

import React, { useState } from "react";
import { Cpu, Database, ExternalLink, Rocket, Sparkles } from "lucide-react";
import {
  HF_DATASETS,
  HF_MODELS,
  HF_PROFILE_URL,
  HF_SPACES,
} from "@/data/huggingface";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

type HFTab = "models" | "datasets" | "spaces";

export function HuggingFaceSection() {
  const [activeTab, setActiveTab] = useState<HFTab>("models");

  return (
    <section id="huggingface" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute top-10 right-0 h-[380px] w-[380px] rounded-full bg-amber-500/8 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-3">
            <Badge variant="amber">
              <Sparkles className="h-3 w-3" />
              Hugging Face Hub · @AngelGabrielTroncoso
            </Badge>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Modelos Open-Source, Datasets & Spaces
            </h2>
            <p className="text-base leading-relaxed text-slate-300">
              Contribuciones activas en fine-tuning eficiente (Unsloth, LoRA 4-bit, SFT y
              alineación DPO) sobre DeepSeek-R1, Qwen2.5, MedGemma y Llama 3.2, además de
              corpus culturales en español/portugués y apps en Gradio & Streamlit.
            </p>
          </div>

          <Button
            href={HF_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            size="md"
          >
            Ver perfil en Hugging Face
            <ExternalLink className="h-4 w-4" />
          </Button>
        </ScrollReveal>

        {/* Tabs */}
        <div className="mt-10 flex flex-wrap gap-2.5" role="tablist" aria-label="Categorías de Hugging Face">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "models"}
            onClick={() => setActiveTab("models")}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 font-mono text-xs font-medium transition-all cursor-pointer ${
              activeTab === "models"
                ? "border-amber-400/60 bg-amber-400/15 text-amber-200"
                : "border-white/10 bg-white/5 text-slate-400 hover:text-white"
            }`}
          >
            <Cpu className="h-4 w-4" />
            Modelos Fine-Tuned ({HF_MODELS.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "spaces"}
            onClick={() => setActiveTab("spaces")}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 font-mono text-xs font-medium transition-all cursor-pointer ${
              activeTab === "spaces"
                ? "border-cyan-400/60 bg-cyan-400/15 text-cyan-200"
                : "border-white/10 bg-white/5 text-slate-400 hover:text-white"
            }`}
          >
            <Rocket className="h-4 w-4" />
            Spaces Interactivos ({HF_SPACES.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "datasets"}
            onClick={() => setActiveTab("datasets")}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 font-mono text-xs font-medium transition-all cursor-pointer ${
              activeTab === "datasets"
                ? "border-violet-400/60 bg-violet-400/15 text-violet-200"
                : "border-white/10 bg-white/5 text-slate-400 hover:text-white"
            }`}
          >
            <Database className="h-4 w-4" />
            Datasets Públicos ({HF_DATASETS.length})
          </button>
        </div>

        {/* Tab content */}
        {activeTab === "models" && (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {HF_MODELS.map((model) => (
              <GlassCard
                key={model.id}
                accent="amber"
                className="flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-xs text-amber-300">
                      {model.technique}
                    </span>
                    {model.likes > 0 && (
                      <Badge variant="amber">★ {model.likes}</Badge>
                    )}
                  </div>
                  <h3 className="font-display text-base font-semibold text-white break-all">
                    {model.shortName}
                  </h3>
                  <p className="font-mono text-[11px] text-slate-400">
                    Base: {model.baseModel}
                  </p>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {model.domain}
                  </p>
                </div>

                <div className="space-y-3 border-t border-white/10 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {model.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={model.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-amber-300 hover:text-amber-200"
                  >
                    Abrir en Hugging Face <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </GlassCard>
            ))}
          </div>
        )}

        {activeTab === "spaces" && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HF_SPACES.map((space) => (
              <GlassCard
                key={space.id}
                accent="cyan"
                className="flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={space.sdk === "streamlit" ? "violet" : "cyan"}>
                      {space.sdk.toUpperCase()}
                    </Badge>
                    {space.likes > 0 && (
                      <span className="font-mono text-xs text-amber-300">
                        ★ {space.likes}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {space.shortName}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {space.description}
                  </p>
                </div>

                <a
                  href={space.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border-t border-white/10 pt-3 font-mono text-xs font-medium text-cyan-300 hover:text-cyan-200"
                >
                  Ejecutar Space <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </GlassCard>
            ))}
          </div>
        )}

        {activeTab === "datasets" && (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {HF_DATASETS.map((ds) => (
              <GlassCard
                key={ds.id}
                accent="violet"
                className="flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-violet-300">
                      {ds.format}
                    </span>
                    <Badge variant="violet">{ds.downloads} descargas</Badge>
                  </div>
                  <h3 className="font-display text-base font-semibold text-white break-all">
                    {ds.shortName}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {ds.description}
                  </p>
                </div>

                <div className="space-y-3 border-t border-white/10 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {ds.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={ds.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-violet-300 hover:text-violet-200"
                  >
                    Explorar Dataset <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </GlassCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
