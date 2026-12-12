"use client";

import { useEffect, useState } from "react";

export interface DeviceCapability {
  mounted: boolean;
  isMobile: boolean;
  isTablet: boolean;
  prefersReducedMotion: boolean;
  supportsWebGL: boolean;
  isLowPower: boolean;
  shouldRender3D: boolean;
  dpr: [number, number];
  particleCount: number;
}

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

export function useDeviceCapability(): DeviceCapability {
  const [state, setState] = useState<DeviceCapability>({
    mounted: false,
    isMobile: false,
    isTablet: false,
    prefersReducedMotion: false,
    supportsWebGL: true,
    isLowPower: false,
    shouldRender3D: false,
    dpr: [1, 1.5],
    particleCount: 1200,
  });

  useEffect(() => {
    const evaluate = () => {
      const mobileMq = window.matchMedia("(max-width: 767px)");
      const tabletMq = window.matchMedia("(min-width: 768px) and (max-width: 1023px)");
      const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

      const isMobile = mobileMq.matches;
      const isTablet = tabletMq.matches;
      const prefersReducedMotion = motionMq.matches;
      const cores = navigator.hardwareConcurrency ?? 4;
      const isLowPower = cores <= 2;
      const supportsWebGL = detectWebGL();

      // Responsive 3D fallback on mobile, reduced motion, or devices without WebGL
      const shouldRender3D =
        supportsWebGL && !prefersReducedMotion && !isMobile && !isLowPower;

      const dpr: [number, number] = isTablet
        ? [1, 1.25]
        : [1, Math.min(window.devicePixelRatio || 1, 2)];

      const particleCount = isTablet ? 650 : 1200;

      setState({
        mounted: true,
        isMobile,
        isTablet,
        prefersReducedMotion,
        supportsWebGL,
        isLowPower,
        shouldRender3D,
        dpr,
        particleCount,
      });
    };

    evaluate();

    window.addEventListener("resize", evaluate, { passive: true });
    return () => window.removeEventListener("resize", evaluate);
  }, []);

  return state;
}
