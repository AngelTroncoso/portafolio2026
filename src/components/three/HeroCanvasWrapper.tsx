"use client";

import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";
import { CSSNeuralFallback, type CoreMode } from "./CSSNeuralFallback";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

const NeuralDataCore = dynamic(() => import("./NeuralDataCore"), {
  ssr: false,
  loading: () => <CSSNeuralFallback mode="neural" />,
});

interface HeroCanvasWrapperProps {
  mode: CoreMode;
}

export function HeroCanvasWrapper({ mode }: HeroCanvasWrapperProps) {
  const capability = useDeviceCapability();

  if (!capability.mounted || !capability.shouldRender3D) {
    return <CSSNeuralFallback mode={mode} />;
  }

  return (
    <WebGLErrorBoundary fallback={<CSSNeuralFallback mode={mode} />}>
      <Suspense fallback={<CSSNeuralFallback mode={mode} />}>
        <div
          className="relative h-full w-full overflow-hidden rounded-3xl border border-white/10 bg-cosmos-900/35 shadow-[0_24px_80px_-24px_rgba(34,211,238,0.25)]"
          role="img"
          aria-label="Escena 3D interactiva del ecosistema de datos, Machine Learning e Inteligencia Artificial"
        >
          <NeuralDataCore
            mode={mode}
            dpr={capability.dpr}
            particleCount={capability.particleCount}
            enableBloom={!capability.isTablet}
          />
          <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              WEBGL REALTIME // THREE.JS + R3F
            </span>
            <span className="hidden sm:inline text-cyan-300/80">
              Mueve el cursor para paralaje 3D
            </span>
          </div>
        </div>
      </Suspense>
    </WebGLErrorBoundary>
  );
}
