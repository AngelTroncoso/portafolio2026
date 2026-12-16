"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

export type AvatarFrameKey =
  | "neutral"
  | "blink"
  | "soft"
  | "medium"
  | "wide"
  | "round"
  | "smile";

const AVATAR_FRAMES: readonly { key: AvatarFrameKey; src: string }[] = [
  { key: "neutral", src: "/images/avatar/neutral.webp" },
  { key: "blink", src: "/images/avatar/blink.webp" },
  { key: "soft", src: "/images/avatar/soft.webp" },
  { key: "medium", src: "/images/avatar/medium.webp" },
  { key: "wide", src: "/images/avatar/wide.webp" },
  { key: "round", src: "/images/avatar/round.webp" },
  { key: "smile", src: "/images/avatar/smile.webp" },
];

interface CSSPortraitFallbackProps {
  isSpeaking: boolean;
  mouthOpen: number;
  roundness?: number;
  isListening?: boolean;
}

function selectActiveFrame({
  isSpeaking,
  mouthOpen,
  roundness,
  isListening,
  isBlinking,
  idleSmile,
}: {
  isSpeaking: boolean;
  mouthOpen: number;
  roundness: number;
  isListening: boolean;
  isBlinking: boolean;
  idleSmile: boolean;
}): AvatarFrameKey {
  if (isBlinking && (!isSpeaking || mouthOpen < 0.25)) {
    return "blink";
  }
  if (!isSpeaking) {
    return isListening || idleSmile ? "smile" : "neutral";
  }
  if (roundness > 0.45 && mouthOpen >= 0.16 && mouthOpen < 0.78) {
    return "round";
  }
  if (mouthOpen < 0.12) return "neutral";
  if (mouthOpen < 0.36) return "soft";
  if (mouthOpen < 0.68) return "medium";
  return "wide";
}

export function CSSPortraitFallback({
  isSpeaking,
  mouthOpen,
  roundness = 0,
  isListening = false,
}: CSSPortraitFallbackProps) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [idleSmile, setIdleSmile] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let blinkTimeout: ReturnType<typeof setTimeout> | undefined;
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      blinkTimeout = setTimeout(() => setIsBlinking(false), 160);
    }, 3800);

    const smileInterval = setInterval(() => {
      setIdleSmile((prev) => !prev);
    }, 5200);

    return () => {
      clearInterval(blinkInterval);
      clearInterval(smileInterval);
      if (blinkTimeout) clearTimeout(blinkTimeout);
    };
  }, []);

  const activeFrame = selectActiveFrame({
    isSpeaking,
    mouthOpen,
    roundness,
    isListening,
    isBlinking,
    idleSmile,
  });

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
          className="relative h-full w-full overflow-hidden rounded-full bg-cosmos-950"
          style={{
            transform: isSpeaking
              ? `scale(${1 + mouthOpen * 0.018})`
              : "scale(1)",
            transition: "transform 90ms ease-out",
          }}
        >
          {AVATAR_FRAMES.map((frame) => {
            const isActive = frame.key === activeFrame;
            return (
              <Image
                key={frame.key}
                src={frame.src}
                alt={
                  frame.key === "neutral"
                    ? "Ángel Gabriel Troncoso Lloncón"
                    : ""
                }
                aria-hidden={frame.key !== "neutral"}
                fill
                sizes="260px"
                priority={frame.key === "neutral" || frame.key === "smile"}
                className={`object-cover object-top transition-opacity duration-75 ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
