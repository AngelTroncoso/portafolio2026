import React from "react";
import { Cloud, ExternalLink } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="no-print border-t border-white/10 bg-cosmos-950/90 py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-400/10 font-mono text-xs font-bold text-cyan-200">
              {PROFILE.monogram}
            </span>
            <span className="font-display text-base font-semibold text-white">
              {PROFILE.fullName}
            </span>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            {PROFILE.headline} · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-cyan-300 transition-colors"
          >
            LinkedIn <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-cyan-300 transition-colors"
          >
            GitHub <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={PROFILE.links.huggingface}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-cyan-300 transition-colors"
          >
            Hugging Face <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={PROFILE.links.kaggle}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-cyan-300 transition-colors"
          >
            Kaggle <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={PROFILE.links.googleSkills}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-cyan-300 transition-colors"
          >
            Google Skills <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href={PROFILE.links.businessAnalyticsPro}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-cyan-300 transition-colors"
          >
            Business Analytics Pro <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        <div className="inline-flex items-center gap-2 self-start rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 font-mono text-xs text-emerald-200 lg:self-auto">
          <Cloud className="h-3.5 w-3.5" />
          Google Cloud Free Tier Ready
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-white/5 px-4 pt-6 text-xs text-slate-500 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between gap-2">
        <span>© 2026 {PROFILE.fullName}. Arquitectura Next.js + Three.js + GSAP.</span>
        <span>Desplegable en Cloud Run Always Free o Firebase Hosting Spark.</span>
      </div>
    </footer>
  );
}
