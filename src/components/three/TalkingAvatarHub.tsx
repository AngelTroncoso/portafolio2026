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

const MALE_VOICE_RE =
  /\b(lorenzo|raul|raúl|pablo|jorge|diego|alvaro|álvaro|tomas|tomás|gonzalo|rodrigo|mateo|emilio|enrique|carlos|juan|antonio|rafael|andres|andrés|sebastian|sebastián|alonso|ramon|ramón|gerardo|hector|héctor|lucas|santiago|miguel|daniel|alejandro|sergio|javier|marcos|nicolas|nicolás|luis|pedro|david|mario|fernando|eduardo|gustavo|oscar|óscar|manuel|ivan|iván|ruben|rubén|esteban|matias|matías|gabriel|angel|ángel|male|hombre|masculin)\b/i;

const FEMALE_VOICE_RE =
  /\b(catalina|francisca|sabina|helena|elena|laura|monica|mónica|paulina|marisol|sofia|sofía|lucia|lucía|paloma|dalia|elvira|salome|salomé|andrea|carmen|valeria|camila|claudia|veronica|verónica|isabela|isabella|maria|maría|ximena|paola|natalia|daniela|patricia|angelica|angélica|female|mujer|femenin)\b/i;

function scoreMaleSpanishVoice(voice: SpeechSynthesisVoice): number {
  const lang = voice.lang.toLowerCase();
  if (!lang.startsWith("es")) return -1;

  let score = 0;
  if (MALE_VOICE_RE.test(voice.name)) {
    score += 100;
  } else if (FEMALE_VOICE_RE.test(voice.name)) {
    score -= 50;
  } else {
    score += 10;
  }

  if (lang.startsWith("es-cl")) score += 25;
  else if (/^es-(419|mx|ar|co|pe|us)/.test(lang)) score += 15;
  else if (lang.startsWith("es-es")) score += 10;
  else score += 5;

  if (/natural|online|enhanced|premium|neural/i.test(voice.name)) {
    score += 8;
  }

  return score;
}

function getRankedSpanishVoices(
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice[] {
  return voices
    .filter((v) => v.lang.toLowerCase().startsWith("es"))
    .sort((a, b) => scoreMaleSpanishVoice(b) - scoreMaleSpanishVoice(a));
}

function formatVoiceLabel(voice: SpeechSynthesisVoice): string {
  const cleanName = voice.name
    .replace(/^Microsoft\s+/i, "")
    .replace(/\s+Online\s+\(Natural\)\s*-\s*Spanish.*$/i, "")
    .replace(/\s*\(.*?\)\s*/g, " ")
    .trim();
  const isMale = MALE_VOICE_RE.test(voice.name);
  return `${cleanName} (${voice.lang})${isMale ? " · M" : ""}`;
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
  const [availableVoices, setAvailableVoices] = useState<
    SpeechSynthesisVoice[]
  >([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>("");
  const [awaitingGesture, setAwaitingGesture] = useState(false);
  const [fallbackMouth, setFallbackMouth] = useState(0);
  const [fallbackRoundness, setFallbackRoundness] = useState(0);

  const shouldRender3DRef = useRef(capability.shouldRender3D);
  useEffect(() => {
    shouldRender3DRef.current = capability.shouldRender3D;
  }, [capability.shouldRender3D]);

  const telemetryRef = useRef<LipSyncTelemetry>({
    mouthOpen: 0,
    mouthWidth: 0,
    roundness: 0,
    smile: 0.25,
    isSpeaking: false,
    isListening: false,
  });

  useEffect(() => {
    telemetryRef.current.isListening = isListening;
  }, [isListening]);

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
    telemetryRef.current = {
      mouthOpen: 0,
      mouthWidth: 0,
      roundness: 0,
      smile: 0.35,
      isSpeaking: false,
      isListening: telemetryRef.current.isListening,
    };
    setFallbackMouth(0);
    setFallbackRoundness(0);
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

      let lastFallbackSync = 0;
      const sampleMouth = () => {
        analyser.getByteFrequencyData(freqData);
        let lowSum = 0;
        const lowEnd = Math.min(6, freqData.length);
        for (let i = 1; i < lowEnd; i++) lowSum += freqData[i];
        const lowAvg = lowSum / Math.max(1, lowEnd - 1);

        let midSum = 0;
        const midEnd = Math.min(19, freqData.length);
        for (let i = 6; i < midEnd; i++) midSum += freqData[i];
        const midAvg = midSum / Math.max(1, midEnd - 6);

        let highSum = 0;
        const highEnd = Math.min(48, freqData.length);
        for (let i = 19; i < highEnd; i++) highSum += freqData[i];
        const highAvg = highSum / Math.max(1, highEnd - 19);

        const vocalEnergy = lowAvg * 0.42 + midAvg * 0.58;
        const rawOpen = Math.min(1, Math.max(0, (vocalEnergy - 16) / 110));
        const prevOpen = telemetryRef.current.mouthOpen;
        const open = prevOpen + (rawOpen - prevOpen) * (rawOpen > prevOpen ? 0.45 : 0.28);

        const rawRound = Math.min(
          1,
          Math.max(0, (lowAvg - highAvg * 1.12 - 6) / 62)
        );
        const prevRound = telemetryRef.current.roundness;
        const roundness = prevRound + (rawRound - prevRound) * 0.3;

        const width = Math.min(0.35, Math.max(-0.2, (highAvg - 22) / 130));
        const smile = Math.min(0.32, Math.max(0.05, 0.28 - open * 0.22));

        telemetryRef.current = {
          mouthOpen: open,
          mouthWidth: width,
          roundness,
          smile,
          isSpeaking: true,
          isListening: telemetryRef.current.isListening,
        };

        if (!shouldRender3DRef.current) {
          const now = performance.now();
          if (now - lastFallbackSync > 45) {
            lastFallbackSync = now;
            setFallbackMouth(open);
            setFallbackRoundness(roundness);
          }
        }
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
      telemetryRef.current = {
        mouthOpen: 0,
        mouthWidth: 0,
        roundness: 0,
        smile: 0.35,
        isSpeaking: false,
        isListening: telemetryRef.current.isListening,
      };
      setFallbackMouth(0);
      setFallbackRoundness(0);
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

  const startFallbackLipLoop = useCallback(
    (initialPulse = 0) => {
      const startTime = performance.now();
      let syllablePulse = initialPulse;
      let lastFallbackSync = 0;

      const tick = () => {
        const elapsed = (performance.now() - startTime) / 1000;
        const breathGate =
          0.32 + 0.68 * Math.max(0, Math.sin(elapsed * 2.2 + 0.5));
        const cadence =
          (Math.abs(Math.sin(elapsed * 9.6)) * 0.54 +
            Math.abs(Math.sin(elapsed * 14.5)) * 0.28) *
          breathGate;
        syllablePulse = syllablePulse * 0.62 + cadence * 0.38;
        const openVal = Math.min(0.92, syllablePulse);
        const widthVal = Math.sin(elapsed * 6.6) * 0.22;
        const roundVal = Math.max(0, Math.sin(elapsed * 3.0));

        telemetryRef.current = {
          mouthOpen: openVal,
          mouthWidth: widthVal,
          roundness: roundVal,
          smile: Math.max(0.08, 0.26 - openVal * 0.2),
          isSpeaking: true,
          isListening: telemetryRef.current.isListening,
        };
        if (!shouldRender3DRef.current) {
          const now = performance.now();
          if (now - lastFallbackSync > 45) {
            lastFallbackSync = now;
            setFallbackMouth(openVal);
            setFallbackRoundness(roundVal);
          }
        }
        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
      return () => {
        syllablePulse = 0.85;
      };
    },
    []
  );

  const resumePlayback = useCallback(async () => {
    if (!isPaused) return;

    if (usingFallbackSpeechRef.current) {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.resume();
      }
      setIsPaused(false);
      setIsSpeaking(true);
      startFallbackLipLoop(0.3);
      return;
    }

    const ctx = audioCtxRef.current;
    if (ctx && audioBufferRef.current) {
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
      startBufferPlaybackAt(pausedOffsetRef.current);
    }
  }, [isPaused, startBufferPlaybackAt, startFallbackLipLoop]);

  // Load browser speech synthesis voices and default to best male Spanish voice
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const syncVoices = () => {
      const ranked = getRankedSpanishVoices(window.speechSynthesis.getVoices());
      setAvailableVoices(ranked);
      setSelectedVoiceURI((prev) => {
        if (prev && ranked.some((v) => v.voiceURI === prev)) return prev;
        return ranked[0]?.voiceURI ?? "";
      });
    };

    syncVoices();
    window.speechSynthesis.addEventListener("voiceschanged", syncVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", syncVoices);
    };
  }, []);

  const speakWithWebSpeechFallback = useCallback(
    (text: string, overrideVoiceURI?: string) => {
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

      const ranked = getRankedSpanishVoices(window.speechSynthesis.getVoices());
      const targetURI = overrideVoiceURI ?? selectedVoiceURI;
      const chosenVoice =
        ranked.find((v) => v.voiceURI === targetURI) ?? ranked[0];

      if (chosenVoice) {
        utterance.voice = chosenVoice;
        utterance.lang = chosenVoice.lang || "es-CL";
      }

      const isExplicitMale = chosenVoice
        ? MALE_VOICE_RE.test(chosenVoice.name)
        : false;
      utterance.rate = isExplicitMale ? 1.0 : 0.97;
      utterance.pitch = isExplicitMale ? 0.93 : 0.72;

      let triggerPulse: (() => void) | null = null;

      utterance.onstart = () => {
        setIsPaused(false);
        setIsSpeaking(true);
        setAwaitingGesture(false);
        triggerPulse = startFallbackLipLoop(0);
      };

      utterance.onboundary = () => {
        triggerPulse?.();
      };

      utterance.onend = () => stopPlayback();
      utterance.onerror = () => stopPlayback();

      window.speechSynthesis.speak(utterance);
    },
    [isMuted, selectedVoiceURI, startFallbackLipLoop, stopPlayback]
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
          setVoiceModeLabel("RAG Web + Voz Masculina");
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
          ok ? "RAG Web + ElevenLabs Activa" : "RAG Web + Voz Masculina"
        );
        if (!welcomeTriggeredRef.current) {
          welcomeTriggeredRef.current = true;
          void speakText(WELCOME_SCRIPT, true);
        }
      })
      .catch(() => {
        if (!active) return;
        setElevenConfigured(false);
        setVoiceModeLabel("RAG Web + Voz Masculina");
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
            roundness={fallbackRoundness}
            isListening={isListening}
          />
        ) : (
          <WebGLErrorBoundary
            fallback={
              <CSSPortraitFallback
                isSpeaking={isSpeaking}
                mouthOpen={fallbackMouth}
                roundness={fallbackRoundness}
                isListening={isListening}
              />
            }
          >
            <Suspense
              fallback={
                <CSSPortraitFallback
                  isSpeaking={isSpeaking}
                  mouthOpen={fallbackMouth}
                  roundness={fallbackRoundness}
                  isListening={isListening}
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
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-cyan-300">
            <Sparkles className="h-3 w-3" />
            Asistente Virtual · Guía RAG del Portafolio
          </span>

          {elevenConfigured === false && availableVoices.length > 0 && (
            <label className="inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
              <span>Voz:</span>
              <select
                value={selectedVoiceURI}
                onChange={(e) => {
                  const nextURI = e.target.value;
                  setSelectedVoiceURI(nextURI);
                  if (isSpeaking && usingFallbackSpeechRef.current) {
                    speakWithWebSpeechFallback(replyText, nextURI);
                  }
                }}
                aria-label="Seleccionar voz del asistente"
                className="max-w-[180px] truncate rounded-lg border border-white/15 bg-cosmos-950/90 px-2 py-0.5 font-mono text-[10px] text-slate-200 focus:border-cyan-400 focus:outline-none cursor-pointer"
              >
                {availableVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {formatVoiceLabel(v)}
                  </option>
                ))}
              </select>
            </label>
          )}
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
