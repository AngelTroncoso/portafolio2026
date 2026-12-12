"use client";

import React, { useState } from "react";
import { FileText, Menu, Sparkles, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Button } from "@/components/ui/Button";

interface NavbarProps {
  onOpenCV: () => void;
}

const NAV_LINKS = [
  { href: "#perfil", label: "Perfil" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#huggingface", label: "Hugging Face" },
  { href: "#github", label: "GitHub" },
  { href: "#powerbi", label: "Power BI" },
  { href: "#credenciales", label: "Credenciales" },
];

export function Navbar({ onOpenCV }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-cosmos-950/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/40 bg-gradient-to-br from-cyan-400/20 to-violet-500/25 font-mono text-xs font-bold text-cyan-200 transition-transform group-hover:scale-105">
            {PROFILE.monogram}
          </span>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-semibold tracking-tight text-white">
              {PROFILE.shortName}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300/80">
              Data · BI · AI Architecture
            </p>
          </div>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-cyan-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            size="sm"
            onClick={onOpenCV}
            className="hidden sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5" />
            CV Ejecutivo
          </Button>
          <Button href="#contacto" variant="primary" size="sm" glow>
            <Sparkles className="h-3.5 w-3.5" />
            Contactar
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 lg:hidden"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-cosmos-950/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navegación móvil">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm text-slate-200 hover:bg-white/5 hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCV();
              }}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-4 py-2.5 text-sm font-medium text-cyan-200"
            >
              <FileText className="h-4 w-4" />
              Ver / Imprimir CV Ejecutivo
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
