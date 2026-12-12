"use client";

import React, {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import dynamic from "next/dynamic";
import {
  Compass,
  ExternalLink,
  Mic,
  MicOff,
  Pause,
  Play,
  Send,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useDeviceCapability } from "@/hooks/useDeviceCapability";
import { WebGLErrorBoundary } from "@/components/three/WebGLErrorBoundary";
import { CSSPortraitFallback } from "@/components/three/CSSPortraitFallback";
import type { LipSyncTelemetry } from "@/components/three/TalkingPortraitCanvas";
import {
  queryPortfolioRag,
  SUGGESTED_QUESTIONS,
  WELCOME_SCRIPT,
  type RagChunk,
} from "@/lib/portfolioRag";

const TalkingPortraitCanvas = dynamic(
  () => import("@/components/three/TalkingPortraitCanvas"),
  {
    ssr: false,
    loading: () => <CSSPortraitFallback isSpeaking={false} mouthOpen={0} />,
  }
);

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

export function TalkingAvatarHub() {
  const capability = useDeviceCapability();

  const [question, setQuestion] = useState("");
  const [replyText, setReplyText] = useState(WELCOME_SCRIPT);
  const [ragMatches, setRagMatches] = useState<RagChunk[]>(() =>
    queryPortfolioRag("bienvenida").matches
  );
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [elevenConfigured, setElevenConfigured] = useState<boolean | null>(null);
  const [voiceModeLabel, setVoiceModeLabel] = useState(
    "RAG Web + ElevenLabs Activa"
  );
  const [awaitingGesture, setAwaitingGesture] = useState(false);
  const [fallbackMouth, setFallbackMouth] = useState(0);

  const telemetryRef = useRef<LipSyncTelemetry>({
    mouthOpen: 0,
    mouthWidth: 0,
    isSpeaking: false,
  });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioBufferRef = useRef<AudioBuffer | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const segmentStartTimeRef = useRef<number>(0);
  const pausedOffsetRef = useRef<number>(0);
  const usingFallbackSpeechRef = useRef<boolean>(false);
  const rafRef = useRef<number>(0);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const welcomeTriggeredRef = useRef<boolean>(false);
  const userStoppedRef = useRef<boolean>(false);

  const navigateToSection = useCallback((sectionId: string) => {
    const id = sectionId.replace(/^#/, "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const stopAudioNodesOnly = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (sourceRef.current) {
      try {
        sourceRef.current.onended = null;
        sourceRef.current.stop();
        sourceRef.current.disconnect();
      } catch {
        // ignore
      }
      sourceRef.current = null;
    }
    telemetryRef.current = { mouthOpen: 0, mouthWidth: 0, isSpeaking: false };
    setFallbackMouth(0);
  }, []);

  const stopPlayback = useCallback(() => {
    userStoppedRef.current = true;
    stopAudioNodesOnly();
    audioBufferRef.current = null;
    pausedOffsetRef.current = 0;
    usingFallbackSpeechRef.current = false;

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsPaused(false);
    setIsLoadingAudio(false);
  }, [stopAudioNodesOnly]);

  const startBufferPlaybackAt = useCallback(
    (offsetSeconds: number) => {
      const ctx = audioCtxRef.current;
      const buffer = audioBufferRef.current;
      if (!ctx || !buffer) return;

      stopAudioNodesOnly();

      const analyser = analyserRef.current ?? ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.72;
      analyserRef.current = analyser;

      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(analyser);
      analyser.connect(ctx.destination);
      sourceRef.current = source;

      const safeOffset = Math.max(0, Math.min(offsetSeconds, buffer.duration));
      pausedOffsetRef.current = safeOffset;
      segmentStartTimeRef.current = ctx.currentTime;
      usingFallbackSpeechRef.current = false;

      const freqData = new Uint8Array(analyser.frequencyBinCount);
      setIsLoadingAudio(false);
      setIsPaused(false);
      setIsSpeaking(true);
      setAwaitingGesture(false);

      const sampleMouth = () => {
        analyser.getByteFrequencyData(freqData);
        let vocalSum = 0;
        const startBin = 3;
        const endBin = Math.min(34, freqData.length);
        for (let i = startBin; i < endBin; i++) {
          vocalSum += freqData[i];
        }
        const avg = vocalSum / Math.max(1, endBin - startBin);
        const open = Math.min(1, Math.max(0, (avg - 18) / 115));

        let sibilantSum = 0;
        const sibEnd = Math.min(64, freqData.length);
        for (let i = 20; i < sibEnd; i++) {
          sibilantSum += freqData[i];
        }
        const sibAvg = sibilantSum / Math.max(1, sibEnd - 20);
        const width = Math.min(0.35, Math.max(-0.2, (sibAvg - 25) / 140));

        telemetryRef.current = {
          mouthOpen: open,
          mouthWidth: width,
          isSpeaking: true,
        };
        setFallbackMouth(open);
        rafRef.current = requestAnimationFrame(sampleMouth);
      };

      source.onended = () => {
        stopAudioNodesOnly();
        audioBufferRef.current = null;
        pausedOffsetRef.current = 0;
        setIsSpeaking(false);
        setIsPaused(false);
      };

      source.start(0, safeOffset);
      rafRef.current = requestAnimationFrame(sampleMouth);
    },
    [stopAudioNodesOnly]
  );

  const pausePlayback = useCallback(() => {
    if (!isSpeaking) return;

    if (usingFallbackSpeechRef.current) {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.pause();
      }
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      telemetryRef.current = { mouthOpen: 0, mouthWidth: 0, isSpeaking: false };
      setFallbackMouth(0);
      setIsSpeaking(false);
      setIsPaused(true);
      return;
    }

    const ctx = audioCtxRef.current;
    if (ctx && audioBufferRef.current) {
      pausedOffsetRef.current += Math.max(
        0,
        ctx.currentTime - segmentStartTimeRef.current
      );
    }
    stopAudioNodesOnly();
    setIsSpeaking(false);
    setIsPaused(true);
  }, [isSpeaking, stopAudioNodesOnly]);

  const resumePlayback = useCallback(async () => {
    if (!isPaused) return;

    if (usingFallbackSpeechRef.current) {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.resume();
      }
      setIsPaused(false);
      setIsSpeaking(true);
      const startTime = performance.now();
      const animateFallback = () => {
        const elapsed = (performance.now() - startTime) / 1000;
        const openVal = Math.min(
          0.8,
          Math.abs(Math.sin(elapsed * 10.5)) * 0.65
        );
        telemetryRef.current = {
          mouthOpen: openVal,
          mouthWidth: Math.sin(elapsed * 6.5) * 0.2,
          isSpeaking: true,
        };
        setFallbackMouth(openVal);
        rafRef.current = requestAnimationFrame(animateFallback);
      };
      rafRef.current = requestAnimationFrame(animateFallback);
      return;
    }

    const ctx = audioCtxRef.current;
    if (ctx && audioBufferRef.current) {
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
      startBufferPlaybackAt(pausedOffsetRef.current);
    }
  }, [isPaused, startBufferPlaybackAt]);

  const speakWithWebSpeechFallback = useCallback(
    (text: string) => {
      if (
        isMuted ||
        typeof window === "undefined" ||
        !("speechSynthesis" in window)
      ) {
        return;
      }

      window.speechSynthesis.cancel();
      usingFallbackSpeechRef.current = true;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "es-CL";
      utterance.rate = 1.02;
      utterance.pitch = 0.96;

      const voices = window.speechSynthesis.getVoices();
      const spanishVoice =
        voices.find((v) => v.lang.startsWith("es-CL")) ??
        voices.find((v) => v.lang.startsWith("es"));
      if (spanishVoice) utterance.voice = spanishVoice;

      let syllablePulse = 0;
      const startTime = performance.now();

      const animateFallbackLips = () => {
        const elapsed = (performance.now() - startTime) / 1000;
        const cadence =
          Math.abs(Math.sin(elapsed * 11.5)) * 0.52 +
          Math.abs(Math.sin(elapsed * 6.3)) * 0.28;
        syllablePulse = syllablePulse * 0.65 + cadence * 0.35;
        const openVal = Math.min(0.88, syllablePulse);
        const widthVal = Math.sin(elapsed * 7.2) * 0.25;

        telemetryRef.current = {
          mouthOpen: openVal,
          mouthWidth: widthVal,
          isSpeaking: true,
        };
        setFallbackMouth(openVal);
        rafRef.current = requestAnimationFrame(animateFallbackLips);
      };

      utterance.onstart = () => {
        setIsPaused(false);
        setIsSpeaking(true);
        setAwaitingGesture(false);
        rafRef.current = requestAnimationFrame(animateFallbackLips);
      };

      utterance.onboundary = () => {
        syllablePulse = 0.85;
      };

      utterance.onend = () => stopPlayback();
      utterance.onerror = () => stopPlayback();

      window.speechSynthesis.speak(utterance);
    },
    [isMuted, stopPlayback]
  );

  const speakText = useCallback(
    async (text: string, isAutoWelcome = false) => {
      userStoppedRef.current = false;
      stopAudioNodesOnly();
      audioBufferRef.current = null;
      pausedOffsetRef.current = 0;
      setIsPaused(false);
      setIsSpeaking(false);
      setReplyText(text);

      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }

      if (isMuted) return;

      if (elevenConfigured === false) {
        if (!isAutoWelcome) {
          speakWithWebSpeechFallback(text);
        } else {
          setAwaitingGesture(true);
        }
        return;
      }

      setIsLoadingAudio(true);

      try {
        const res = await fetch("/api/avatar/speak", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text }),
        });

        if (!res.ok) {
          setElevenConfigured(false);
          setVoiceModeLabel("RAG Web + Voz Local");
          setIsLoadingAudio(false);
          if (!isAutoWelcome) {
            speakWithWebSpeechFallback(text);
          } else {
            setAwaitingGesture(true);
          }
          return;
        }

        const arrayBuf = await res.arrayBuffer();
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;

        if (!audioCtxRef.current || audioCtxRef.current.state === "closed") {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;

        const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
        audioBufferRef.current = decoded;
        pausedOffsetRef.current = 0;

        if (ctx.state === "suspended") {
          try {
            await ctx.resume();
          } catch {
            // Browser blocked autoplay before user gesture
          }
        }

        if (ctx.state === "suspended") {
          setIsLoadingAudio(false);
          setAwaitingGesture(true);
          return;
        }

        setElevenConfigured(true);
        setVoiceModeLabel("RAG Web + ElevenLabs Activa");
        startBufferPlaybackAt(0);
      } catch {
        setIsLoadingAudio(false);
        if (!isAutoWelcome) {
          speakWithWebSpeechFallback(text);
        } else {
          setAwaitingGesture(true);
        }
      }
    },
    [
      elevenConfigured,
      isMuted,
      speakWithWebSpeechFallback,
      startBufferPlaybackAt,
      stopAudioNodesOnly,
    ]
  );

  // Check ElevenLabs readiness and prepare/auto-attempt welcome greeting
  useEffect(() => {
    let active = true;
    fetch("/api/avatar/speak")
      .then((res) => res.json())
      .then((data: { configured?: boolean }) => {
        if (!active) return;
        const ok = Boolean(data.configured);
        setElevenConfigured(ok);
        setVoiceModeLabel(
          ok ? "RAG Web + ElevenLabs Activa" : "RAG Web + Voz Local"
        );
        if (!welcomeTriggeredRef.current) {
          welcomeTriggeredRef.current = true;
          void speakText(WELCOME_SCRIPT, true);
        }
      })
      .catch(() => {
        if (!active) return;
        setElevenConfigured(false);
        setVoiceModeLabel("RAG Web + Voz Local");
        setAwaitingGesture(true);
      });

    return () => {
      active = false;
    };
    // Run once on mount to initialize voice status and welcome audio
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Unlock buffered welcome audio seamlessly on first user interaction if browser blocked autoplay
  useEffect(() => {
    if (!awaitingGesture) return;

    const unlockOnGesture = async () => {
      if (userStoppedRef.current || isMuted) return;
      if (audioBufferRef.current && audioCtxRef.current) {
        if (audioCtxRef.current.state === "suspended") {
          try {
            await audioCtxRef.current.resume();
          } catch {
            return;
          }
        }
        if (audioCtxRef.current.state === "running") {
          setAwaitingGesture(false);
          startBufferPlaybackAt(pausedOffsetRef.current);
        }
      }
    };

    window.addEventListener("pointerdown", unlockOnGesture, { once: true });
    return () => window.removeEventListener("pointerdown", unlockOnGesture);
  }, [awaitingGesture, isMuted, startBufferPlaybackAt]);

  useEffect(() => {
    return () => {
      stopPlayback();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore
        }
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        void audioCtxRef.current.close();
      }
    };
  }, [stopPlayback]);

  const handleAsk = useCallback(
    (promptText: string) => {
      const cleaned = promptText.trim();
      if (!cleaned) return;
      const rag = queryPortfolioRag(cleaned);
      setQuestion("");
      setRagMatches(rag.matches);
      void speakText(rag.answer, false);
    },
    [speakText]
  );

  const handleWelcomeControl = async () => {
    if (isSpeaking) {
      pausePlayback();
      return;
    }
    if (isPaused) {
      await resumePlayback();
      return;
    }
    if (audioBufferRef.current && audioCtxRef.current) {
      if (audioCtxRef.current.state === "suspended") {
        await audioCtxRef.current.resume();
      }
      setRagMatches(queryPortfolioRag("bienvenida").matches);
      setReplyText(WELCOME_SCRIPT);
      startBufferPlaybackAt(0);
      return;
    }
    setRagMatches(queryPortfolioRag("bienvenida").matches);
    void speakText(WELCOME_SCRIPT, false);
  };

  const toggleVoiceInput = () => {
    if (typeof window === "undefined") return;

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      setReplyText(
        "Tu navegador no soporta micrófono directo por Web Speech API; escribe tu pregunta abajo y te guiaré por el portafolio."
      );
      return;
    }

    const rec = new SpeechRec();
    rec.lang = "es-CL";
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript ?? "";
      setIsListening(false);
      if (transcript.trim()) {
        setQuestion(transcript);
        handleAsk(transcript);
      }
    };
    rec.onerror = () => setIsListening(false);
    rec.onend = () => setIsListening(false);

    recognitionRef.current = rec;
    setIsListening(true);
    rec.start();
  };

  return (
    <div className="space-y-3.5">
      {/* Interactive WebGL Talking Portrait Viewport */}
      <div
        className="relative h-[320px] w-full overflow-hidden rounded-3xl border border-cyan-400/25 bg-cosmos-900/45 shadow-[0_24px_80px_-24px_rgba(34,211,238,0.28)] sm:h-[360px]"
        role="region"
        aria-label="Asistente virtual de Ángel Troncoso con sincronización labial y guía RAG"
      >
        {!capability.mounted || !capability.shouldRender3D ? (
          <CSSPortraitFallback
            isSpeaking={isSpeaking}
            mouthOpen={fallbackMouth}
          />
        ) : (
          <WebGLErrorBoundary
            fallback={
              <CSSPortraitFallback
                isSpeaking={isSpeaking}
                mouthOpen={fallbackMouth}
              />
            }
          >
            <Suspense
              fallback={
                <CSSPortraitFallback
                  isSpeaking={isSpeaking}
                  mouthOpen={fallbackMouth}
                />
              }
            >
              <TalkingPortraitCanvas
                telemetryRef={telemetryRef}
                dpr={capability.dpr}
              />
            </Suspense>
          </WebGLErrorBoundary>
        )}

        {/* Top status overlay */}
        <div className="pointer-events-none absolute top-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-cosmos-950/80 px-2.5 py-1 font-mono text-[10px] text-slate-200 backdrop-blur-md">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isSpeaking
                  ? "bg-cyan-300 animate-ping"
                  : isPaused
                    ? "bg-amber-300"
                    : elevenConfigured
                      ? "bg-emerald-400"
                      : "bg-amber-400"
              }`}
            />
            {isLoadingAudio
              ? "PREPARANDO BIENVENIDA..."
              : isSpeaking
                ? "HABLANDO // LIP-SYNC"
                : isPaused
                  ? "EN PAUSA"
                  : awaitingGesture
                    ? "LISTO · HAZ CLIC PARA ESCUCHAR"
                    : voiceModeLabel}
          </span>
        </div>

        {/* Bottom quick audio controls with dedicated Pause/Resume & Stop */}
        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleWelcomeControl}
              disabled={isLoadingAudio}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-1.5 font-mono text-xs font-medium backdrop-blur-md transition-colors cursor-pointer disabled:opacity-60 ${
                isSpeaking
                  ? "border-amber-400/55 bg-amber-400/20 text-amber-100 hover:bg-amber-400/30"
                  : isPaused
                    ? "border-emerald-400/55 bg-emerald-400/20 text-emerald-100 hover:bg-emerald-400/30"
                    : "border-cyan-400/50 bg-cosmos-950/85 text-cyan-200 hover:bg-cyan-400/20"
              }`}
            >
              {isSpeaking ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pausar
                </>
              ) : isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Reanudar
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Escuchar Bienvenida
                </>
              )}
            </button>

            {(isSpeaking || isPaused) && (
              <button
                type="button"
                onClick={stopPlayback}
                className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-cosmos-950/85 px-2.5 py-1.5 font-mono text-xs text-slate-300 backdrop-blur-md hover:border-rose-400/40 hover:text-rose-200 cursor-pointer"
                aria-label="Detener audio"
                title="Detener"
              >
                <Square className="h-3 w-3 fill-current" />
                Detener
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              if (!isMuted) stopPlayback();
              setIsMuted((m) => !m);
            }}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-cosmos-950/85 text-slate-300 backdrop-blur-md hover:text-cyan-200 cursor-pointer"
            aria-label={isMuted ? "Activar audio" : "Silenciar audio"}
            title={isMuted ? "Activar audio" : "Silenciar audio"}
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-amber-300" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* RAG Conversational Transcript + Direct Section Guidance */}
      <div className="glass-panel rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300">
            <Sparkles className="h-3 w-3" />
            Asistente Virtual · Guía RAG del Portafolio
          </span>
        </div>

        <p className="text-xs leading-relaxed text-slate-200">{replyText}</p>

        {/* Retrieved RAG Context Navigation Chips */}
        {ragMatches.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-2.5">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400 mr-1">
              <Compass className="h-3 w-3 text-violet-300" />
              Guía directa:
            </span>
            {ragMatches.map((chunk) => (
              <div key={chunk.id} className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => navigateToSection(chunk.sectionId)}
                  className="rounded-lg border border-violet-400/30 bg-violet-400/10 px-2 py-1 font-mono text-[10px] text-violet-200 transition-colors hover:border-violet-300/60 hover:bg-violet-400/20 cursor-pointer"
                >
                  Ir a {chunk.sectionLabel}
                </button>
                {chunk.externalUrl && (
                  <a
                    href={chunk.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-2 py-1 font-mono text-[10px] text-emerald-200 hover:bg-emerald-400/20"
                  >
                    {chunk.externalLabel ?? "Abrir"}
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Suggested 1-click questions */}
        <div className="flex flex-wrap gap-1.5">
          {SUGGESTED_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => handleAsk(q)}
              className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-200 cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input + Mic + Send */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAsk(question);
          }}
          className="flex items-center gap-2 pt-1"
        >
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Pregúntame sobre PACE, exoplanetas, stack o colaboración..."
            className="min-w-0 flex-1 rounded-xl border border-white/15 bg-cosmos-950/80 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
          />

          <button
            type="button"
            onClick={toggleVoiceInput}
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
              isListening
                ? "border-rose-400/60 bg-rose-500/20 text-rose-200 animate-pulse"
                : "border-white/15 bg-white/5 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200"
            }`}
            aria-label={isListening ? "Detener micrófono" : "Hablar por micrófono"}
            title="Hablar por micrófono"
          >
            {isListening ? (
              <MicOff className="h-4 w-4" />
            ) : (
              <Mic className="h-4 w-4" />
            )}
          </button>

          <button
            type="submit"
            disabled={!question.trim() || isLoadingAudio}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-gradient-to-r from-cyan-400 to-violet-500 px-3 font-mono text-xs font-semibold text-slate-950 hover:brightness-110 disabled:opacity-50 cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
            Consultar
          </button>
        </form>
      </div>
    </div>
  );
}
