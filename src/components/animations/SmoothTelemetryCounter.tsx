"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface SmoothTelemetryCounterProps {
  value: number;
  suffix?: string;
  durationMs?: number;
}

export function SmoothTelemetryCounter({
  value,
  suffix = "",
  durationMs = 1100,
}: SmoothTelemetryCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / durationMs, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, durationMs, prefersReducedMotion]);

  const renderedValue = prefersReducedMotion ? value : display;

  return (
    <span ref={ref}>
      {renderedValue}
      {suffix}
    </span>
  );
}
