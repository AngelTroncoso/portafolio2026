import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  accent?: "cyan" | "violet" | "emerald" | "amber" | "neutral";
}

const ACCENT_RING: Record<NonNullable<GlassCardProps["accent"]>, string> = {
  cyan: "hover:border-cyan-400/40 hover:shadow-[0_24px_60px_-18px_rgba(34,211,238,0.2)]",
  violet: "hover:border-violet-400/40 hover:shadow-[0_24px_60px_-18px_rgba(139,92,246,0.22)]",
  emerald: "hover:border-emerald-400/40 hover:shadow-[0_24px_60px_-18px_rgba(16,185,129,0.2)]",
  amber: "hover:border-amber-400/40 hover:shadow-[0_24px_60px_-18px_rgba(245,158,11,0.2)]",
  neutral: "hover:border-white/20",
};

export function GlassCard({
  children,
  className,
  interactive = true,
  accent = "cyan",
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-panel rounded-2xl p-6",
        interactive &&
          "transition-all duration-200 ease-out hover:-translate-y-0.5",
        interactive && ACCENT_RING[accent],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
