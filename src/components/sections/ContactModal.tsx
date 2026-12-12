"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; provider: string }
  | { state: "needs_activation"; message: string }
  | { state: "error"; message: string };

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Oportunidad Data Analyst / BI / IA");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SubmitStatus>({ state: "idle" });
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const activationFormRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => nameInputRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ state: "submitting" });

    const formData = new FormData(e.currentTarget);

    // Optional Web3Forms path if NEXT_PUBLIC_WEB3FORMS_KEY is configured
    if (WEB3FORMS_KEY) {
      formData.append("access_key", WEB3FORMS_KEY);
      formData.append("from_name", `${name} (Portafolio Web)`);
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData,
        });
        const data = (await res.json()) as { success?: boolean; message?: string };
        if (res.ok && data.success) {
          setStatus({ state: "success", provider: "Web3Forms" });
          setName("");
          setEmail("");
          setMessage("");
          return;
        }
        setStatus({
          state: "error",
          message: data.message ?? "No se pudo completar el envío con Web3Forms.",
        });
        return;
      } catch {
        setStatus({
          state: "error",
          message: "Error de red al contactar el servicio de envío.",
        });
        return;
      }
    }

    // Default 100% free FormSubmit AJAX path (no signup required)
    formData.append("_subject", `[Portafolio] ${subject} — ${name}`);
    formData.append("_template", "table");
    formData.append("_captcha", "false");

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      });

      const data = (await res.json()) as {
        success?: boolean | string;
        message?: string;
      };

      const isOk = res.ok && (data.success === true || data.success === "true");
      if (isOk) {
        setStatus({ state: "success", provider: "FormSubmit" });
        setName("");
        setEmail("");
        setMessage("");
        return;
      }

      const rawMsg = (data.message ?? "").toLowerCase();
      if (
        rawMsg.includes("confirm") ||
        rawMsg.includes("activate") ||
        rawMsg.includes("activation") ||
        rawMsg.includes("verify")
      ) {
        setStatus({
          state: "needs_activation",
          message:
            "FormSubmit requiere confirmar tu correo por única vez antes de habilitar los envíos AJAX.",
        });
        return;
      }

      setStatus({
        state: "error",
        message:
          data.message ||
          "No se pudo enviar automáticamente. Puedes usar Gmail Web, Outlook Web o activar FormSubmit abajo.",
      });
    } catch {
      setStatus({
        state: "error",
        message:
          "Sin conexión con el servicio externo. Usa los accesos directos de Gmail/Outlook Web o copia el correo.",
      });
    }
  };

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    message ? `${message}\n\n— ${name} (${email})` : ""
  )}`;

  const outlookUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(
    PROFILE.email
  )}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    message ? `${message}\n\n— ${name} (${email})` : ""
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Enviar mensaje directo a Ángel Troncoso"
      onClick={onClose}
    >
      <div
        className="glass-panel relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-cyan-400/30 bg-cosmos-900/95 shadow-[0_30px_90px_-20px_rgba(34,211,238,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
          <div className="space-y-1.5">
            <Badge variant="cyan">
              <Mail className="h-3 w-3" />
              Envío directo a bandeja · Gratis
            </Badge>
            <h3 className="font-display text-xl font-bold text-white">
              Escribir a {PROFILE.shortName}
            </h3>
            <p className="font-mono text-xs text-slate-400">
              Destino: <span className="text-cyan-300">{PROFILE.email}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
            aria-label="Cerrar formulario de contacto"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 space-y-5">
          {status.state === "success" ? (
            <div className="rounded-2xl border border-emerald-400/35 bg-emerald-400/10 p-6 text-center space-y-3">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-300" />
              <h4 className="font-display text-lg font-semibold text-white">
                ¡Mensaje enviado correctamente!
              </h4>
              <p className="text-sm text-slate-300">
                Tu consulta fue despachada vía{" "}
                <span className="font-mono text-emerald-300">{status.provider}</span>{" "}
                hacia <span className="font-mono text-white">{PROFILE.email}</span>.
              </p>
              <div className="pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setStatus({ state: "idle" })}
                >
                  Enviar otro mensaje
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot anti-spam */}
              <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span className="font-mono text-xs text-slate-300">
                    Tu nombre *
                  </span>
                  <input
                    ref={nameInputRef}
                    type="text"
                    name="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej: Camila Rojas"
                    className="w-full rounded-xl border border-white/15 bg-cosmos-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="font-mono text-xs text-slate-300">
                    Tu correo *
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@empresa.com"
                    className="w-full rounded-xl border border-white/15 bg-cosmos-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="font-mono text-xs text-slate-300">Asunto *</span>
                <input
                  type="text"
                  name="subject"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-cosmos-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="font-mono text-xs text-slate-300">
                  Mensaje *
                </span>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Cuéntame sobre el proyecto, vacante o colaboración..."
                  className="w-full resize-y rounded-xl border border-white/15 bg-cosmos-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                />
              </label>

              {(status.state === "error" || status.state === "needs_activation") && (
                <div className="rounded-xl border border-amber-400/35 bg-amber-400/10 p-3.5 text-xs leading-relaxed text-amber-100 space-y-2">
                  <p>{status.message}</p>
                  {status.state === "needs_activation" && (
                    <button
                      type="button"
                      onClick={() => activationFormRef.current?.submit()}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/50 bg-amber-300/20 px-3 py-1.5 font-mono text-xs font-semibold text-amber-100 hover:bg-amber-300/30 cursor-pointer"
                    >
                      Activar FormSubmit (envío HTML único)
                      <ExternalLink className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                  {WEB3FORMS_KEY
                    ? "Conectado vía Web3Forms"
                    : "Vía FormSubmit (gratis, sin backend)"}
                </p>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  glow
                  disabled={status.state === "submitting"}
                >
                  {status.state === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Enviar Mensaje
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}

          {/* Hidden standard HTML form for 1-time FormSubmit inbox activation */}
          <form
            ref={activationFormRef}
            action={`https://formsubmit.co/${PROFILE.email}`}
            method="POST"
            target="_blank"
            className="hidden"
          >
            <input type="hidden" name="name" value={name || "Activación Portafolio"} />
            <input
              type="hidden"
              name="email"
              value={email || PROFILE.email}
            />
            <input
              type="hidden"
              name="_subject"
              value="[Portafolio] Activación inicial FormSubmit"
            />
            <input
              type="hidden"
              name="message"
              value={
                message ||
                "Activación inicial del formulario del portafolio web."
              }
            />
          </form>

          {/* Direct Webmail & Copy fallbacks (never fail without desktop email app) */}
          <div className="border-t border-white/10 pt-4">
            <p className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Alternativas instantáneas desde el navegador
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 font-mono text-xs text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    ¡Correo copiado!
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copiar {PROFILE.email}
                  </>
                )}
              </button>

              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 font-mono text-xs text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200"
              >
                Abrir en Gmail Web <ExternalLink className="h-3 w-3" />
              </a>

              <a
                href={outlookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 font-mono text-xs text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200"
              >
                Abrir en Outlook Web <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
