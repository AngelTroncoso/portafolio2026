"use client";

import React from "react";
import Image from "next/image";

interface CSSPortraitFallbackProps {
  isSpeaking: boolean;
  mouthOpen: number;
}

export function CSSPortraitFallback({
  isSpeaking,
  mouthOpen,
}: CSSPortraitFallbackProps) {
  const glowScale = 1 + mouthOpen * 0.08;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      aria-label="Retrato digital interactivo de Ángel Troncoso"
    >
      <div
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-gradient-to-tr from-cyan-400/25 via-sky-400/15 to-violet-500/25 blur-2xl transition-transform duration-100"
        style={{ transform: `scale(${glowScale})` }}
      />

      <div className="relative flex h-56 w-56 items-center justify-center rounded-full border-2 border-cyan-400/50 bg-gradient-to-b from-slate-900 to-cosmos-950 p-1.5 shadow-[0_0_40px_-8px_rgba(34,211,238,0.45)] sm:h-64 sm:w-64">
        <div
          className={`absolute inset-0 rounded-full border border-dashed border-violet-400/45 ${
            isSpeaking ? "animate-orbit-slow" : ""
          }`}
        />
        <div
          className="relative h-full w-full overflow-hidden rounded-full bg-gradient-to-b from-slate-900/90 to-cosmos-950"
          style={{
            transform: isSpeaking
              ? `scale(${1 + mouthOpen * 0.025})`
              : "scale(1)",
            transition: "transform 80ms ease-out",
          }}
        >
          <Image
            src="/images/angel-portrait-cutout.png"
            alt="Ángel Gabriel Troncoso Lloncón"
            fill
            sizes="260px"
            priority
            className="object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}
