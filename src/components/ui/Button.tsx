import React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  glow?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonProps = BaseProps &
  (
    | ({ href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>)
  );

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 text-slate-950 font-semibold hover:brightness-110 border border-cyan-300/40",
  secondary:
    "bg-white/10 text-slate-50 hover:bg-white/15 border border-white/15",
  outline:
    "bg-slate-900/60 text-cyan-200 hover:bg-cyan-400/10 border border-cyan-400/35 hover:border-cyan-400/60",
  ghost:
    "bg-transparent text-slate-300 hover:text-white hover:bg-white/5 border border-transparent",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-xs rounded-lg",
  md: "px-5 py-2.5 text-sm rounded-xl",
  lg: "px-6 py-3.5 text-base rounded-xl",
};

export function Button({
  variant = "primary",
  size = "md",
  glow = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-cosmos-950 active:scale-[0.98] hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none",
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    glow && "shadow-[0_0_28px_-4px_rgba(34,211,238,0.55)]",
    className
  );

  if ("href" in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = props as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
