"use client";

import React from "react";
import { TELEMETRY_METRICS } from "@/data/profile";
import { GlassCard } from "@/components/ui/GlassCard";
import { SmoothTelemetryCounter } from "@/components/animations/SmoothTelemetryCounter";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";

const ACCENT_TEXT: Record<(typeof TELEMETRY_METRICS)[number]["accent"], string> = {
  cyan: "text-cyan-300",
  violet: "text-violet-300",
  amber: "text-amber-300",
  emerald: "text-emerald-300",
};

export function MetricsBand() {
  return (
    <section id="perfil" className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TELEMETRY_METRICS.map((metric) => (
            <StaggerItem key={metric.id}>
              <GlassCard accent={metric.accent} className="h-full">
                <p
                  className={`font-display text-3xl font-bold tracking-tight sm:text-4xl ${ACCENT_TEXT[metric.accent]}`}
                >
                  <SmoothTelemetryCounter
                    value={metric.value}
                    suffix={metric.suffix}
                  />
                </p>
                <p className="mt-2 font-display text-sm font-semibold text-white">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {metric.sublabel}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
