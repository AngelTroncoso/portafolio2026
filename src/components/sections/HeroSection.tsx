"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  ArrowDownRight,
  ExternalLink,
  FileText,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { TalkingAvatarHub } from "@/components/three/TalkingAvatarHub";

interface HeroSectionProps {
  onOpenCV: () => void;
}

export function HeroSection({ onOpenCV }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-stagger]", {
        y: 16,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative overflow-hidden pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Atmospheric cosmic glows */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-[460px] w-[460px] rounded-full bg-cyan-500/12 blur-[130px]" />
      <div className="pointer-events-none absolute top-24 right-1/6 h-[420px] w-[420px] rounded-full bg-violet-600/14 blur-[130px]" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="space-y-7 lg:col-span-6">
          <div data-hero-stagger className="flex flex-wrap items-center gap-2.5">
            <Badge variant="cyan">
              <MapPin className="h-3 w-3" />
              {PROFILE.location}
            </Badge>
            <Badge variant="emerald">Modalidad Híbrida & Remota</Badge>
          </div>

          <div data-hero-stagger className="space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-300/90">
              {PROFILE.headline}
            </p>
            <h1 className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-bold leading-[1.03] tracking-tight text-white">
              {PROFILE.shortName}{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">
                Lloncón
              </span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.tagline}
            </p>
          </div>

          <div data-hero-stagger className="flex flex-wrap items-center gap-3.5">
            <Button href="#github" variant="primary" size="lg" glow>
              Explorar Portafolio
              <ArrowDownRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" onClick={onOpenCV}>
              <FileText className="h-4 w-4" />
              CV Ejecutivo / PDF
            </Button>
          </div>

          <div
            data-hero-stagger
            className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-mono text-xs text-slate-400"
          >
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-cyan-300 transition-colors"
            >
              LinkedIn <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-cyan-300 transition-colors"
            >
              GitHub (@AngelTroncoso) <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.links.huggingface}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-amber-300 transition-colors"
            >
              Hugging Face <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.links.kaggle}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-sky-300 transition-colors"
            >
              Kaggle <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.links.googleSkills}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-emerald-300 transition-colors"
            >
              Google Skills <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.links.businessAnalyticsPro}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-violet-300 transition-colors"
            >
              Business Analytics Pro <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        {/* Interactive Talking Portrait Avatar (WebGL Lip-Sync + ElevenLabs Voice) */}
        <div className="lg:col-span-6">
          <TalkingAvatarHub />
        </div>
      </div>
    </section>
  );
}
