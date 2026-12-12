"use client";

import React from "react";

export type CoreMode = "neural" | "bi" | "spatial";

const MODE_COLORS: Record<
  CoreMode,
  { primary: string; secondary: string; label: string }
> = {
  neural: {
    primary: "#22d3ee",
    secondary: "#8b5cf6",
    label: "NEURAL CORE // LLMs & ML",
  },
  bi: {
    primary: "#38bdf8",
    secondary: "#10b981",
    label: "QUANTUM BI // POWER BI & FINANZAS",
  },
  spatial: {
    primary: "#10b981",
    secondary: "#22d3ee",
    label: "SPATIAL MESH // AGENTES & DATOS",
  },
};

export function CSSNeuralFallback({ mode = "neural" }: { mode?: CoreMode }) {
  const palette = MODE_COLORS[mode];

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-cosmos-900/40"
      aria-label="Visualización orbital de inteligencia de datos"
    >
      <div
        className="pointer-events-none absolute h-72 w-72 rounded-full blur-3xl opacity-30 animate-pulse-core"
        style={{
          background: `radial-gradient(circle, ${palette.primary}, ${palette.secondary}, transparent 70%)`,
        }}
      />

      <svg
        viewBox="0 0 320 320"
        className="relative z-10 h-64 w-64 sm:h-72 sm:w-72"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="fallbackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.primary} />
            <stop offset="100%" stopColor={palette.secondary} />
          </linearGradient>
        </defs>

        <g className="origin-center animate-orbit-slow" style={{ transformOrigin: "160px 160px" }}>
          <circle
            cx="160"
            cy="160"
            r="128"
            fill="none"
            stroke="url(#fallbackGrad)"
            strokeWidth="1"
            strokeDasharray="6 10"
            opacity="0.55"
          />
          <circle cx="160" cy="32" r="4" fill={palette.primary} />
          <circle cx="288" cy="160" r="4" fill={palette.secondary} />
        </g>

        <g
          className="origin-center animate-orbit-reverse"
          style={{ transformOrigin: "160px 160px" }}
        >
          <ellipse
            cx="160"
            cy="160"
            rx="98"
            ry="54"
            fill="none"
            stroke={palette.primary}
            strokeWidth="1.2"
            opacity="0.5"
          />
          <ellipse
            cx="160"
            cy="160"
            rx="54"
            ry="98"
            fill="none"
            stroke={palette.secondary}
            strokeWidth="1.2"
            opacity="0.45"
          />
        </g>

        <polygon
          points="160,92 218,126 218,194 160,228 102,194 102,126"
          fill="rgba(34, 211, 238, 0.08)"
          stroke="url(#fallbackGrad)"
          strokeWidth="2"
        />
        <circle cx="160" cy="160" r="24" fill="url(#fallbackGrad)" opacity="0.25" />
        <circle cx="160" cy="160" r="9" fill={palette.primary} />
      </svg>

      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-slate-400">
        <span>{palette.label}</span>
        <span className="text-cyan-300">2D/CSS OPTIMIZED</span>
      </div>
    </div>
  );
}
