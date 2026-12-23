"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

export interface LipSyncTelemetry {
  mouthOpen: number;
  mouthWidth: number;
  roundness: number;
  smile: number;
  isSpeaking: boolean;
  isListening: boolean;
}

interface TalkingPortraitCanvasProps {
  telemetryRef: React.MutableRefObject<LipSyncTelemetry>;
  dpr: [number, number];
}

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;
  uniform float uSpeaking;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Gentle 2.5D facial depth bulge so subtle head turns feel volumetric instead of flat
    vec2 center = uv - vec2(0.5, 0.52);
    float faceMask = exp(-dot(center, center) * 6.5);
    float breath = sin(uTime * 1.4) * 0.008 * (1.0 - uv.y);
    pos.z += faceMask * 0.14 + breath * (1.0 + uSpeaking * 0.35);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

// 4x2 sprite atlas (/images/avatar/avatar-sheet.webp):
// Row 0 (top):    0 = neutral, 1 = blink, 2 = soft, 3 = medium
// Row 1 (bottom): 4 = wide,    5 = round, 6 = smile
const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform float uSpeaking;
  uniform float uMouthOpen;
  uniform float uBlink;
  uniform float uReady;
  uniform vec4 uWeightsA; // neutral, soft, medium, wide
  uniform vec3 uWeightsB; // round, smile, unused

  vec3 sampleAtlas(int index, vec2 localUv) {
    float idx = float(index);
    float col = mod(idx, 4.0);
    float rowFromTop = floor(idx / 4.0);
    float rowOffsetV = 0.5 * (1.0 - rowFromTop);
    vec2 safeUv = clamp(localUv, vec2(0.003), vec2(0.997));
    vec2 atlasUv = vec2(col * 0.25 + safeUv.x * 0.25, rowOffsetV + safeUv.y * 0.5);
    return texture2D(uTexture, atlasUv).rgb;
  }

  void main() {
    vec2 uv = vUv;
    float portalDist = length(uv - vec2(0.5, 0.5));

    // Subtle organic framing & conversational breathing inside the circular portal
    vec2 headShift = vec2(
      sin(uTime * 0.9) * 0.0022,
      sin(uTime * 1.45) * 0.0026 + uMouthOpen * 0.0025
    );
    vec2 localUv = uv - headShift;

    // Accumulate weighted real Nano Banana 3 frames (at most 2-3 active weights at once)
    vec3 portrait = vec3(0.0);
    float totalW = 0.0;

    if (uWeightsA.x > 0.005) { portrait += sampleAtlas(0, localUv) * uWeightsA.x; totalW += uWeightsA.x; }
    if (uWeightsA.y > 0.005) { portrait += sampleAtlas(2, localUv) * uWeightsA.y; totalW += uWeightsA.y; }
    if (uWeightsA.z > 0.005) { portrait += sampleAtlas(3, localUv) * uWeightsA.z; totalW += uWeightsA.z; }
    if (uWeightsA.w > 0.005) { portrait += sampleAtlas(4, localUv) * uWeightsA.w; totalW += uWeightsA.w; }
    if (uWeightsB.x > 0.005) { portrait += sampleAtlas(5, localUv) * uWeightsB.x; totalW += uWeightsB.x; }
    if (uWeightsB.y > 0.005) { portrait += sampleAtlas(6, localUv) * uWeightsB.y; totalW += uWeightsB.y; }

    portrait = totalW > 0.001 ? portrait / totalW : sampleAtlas(0, localUv);

    // Composite real blink eyelids cleanly over the upper-eye region even mid-speech
    if (uBlink > 0.005) {
      vec2 eyeCenter = vec2(0.513, 0.650);
      vec2 eyeDist = (localUv - eyeCenter) / vec2(0.225, 0.095);
      float eyeMask = smoothstep(1.25, 0.35, dot(eyeDist, eyeDist));
      if (eyeMask > 0.005) {
        vec3 blinkCol = sampleAtlas(1, localUv);
        portrait = mix(portrait, blinkCol, eyeMask * uBlink);
      }
    }

    // Smooth dark obsidian fade at portal edge + reactive cyan/violet cosmic aura
    vec3 obsidianBg = vec3(0.027, 0.048, 0.106);
    vec3 col = mix(obsidianBg, portrait, uReady);

    float edgeFade = smoothstep(0.32, 0.475, portalDist);
    vec3 auraCol = mix(vec3(0.133, 0.827, 0.933), vec3(0.545, 0.361, 0.965), 0.45);
    col = mix(col, obsidianBg + auraCol * (0.09 + uSpeaking * 0.08 + uMouthOpen * 0.06), edgeFade * 0.65);

    // Subtle holographic scanline shimmer restricted strictly to outer dark edge
    float scan = sin(uv.y * 210.0 + uTime * 2.5) * 0.008 * edgeFade;
    col += auraCol * scan;

    // Circular portal clip & reactive cyan/violet rim
    float portalAlpha = smoothstep(0.482, 0.450, portalDist);
    float rim = smoothstep(0.482, 0.460, portalDist) * smoothstep(0.432, 0.457, portalDist);
    vec3 rimCol = mix(
      vec3(0.133, 0.827, 0.933),
      vec3(0.545, 0.361, 0.965),
      0.5 + 0.5 * sin(uTime * 1.6 + uv.x * 4.0)
    );
    col += rimCol * rim * (0.65 + uSpeaking * 0.65 + uMouthOpen * 0.5);

    gl_FragColor = vec4(col, portalAlpha);
  }
`;

function clamp01(v: number): number {
  return Math.min(1, Math.max(0, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function PortraitMesh({
  telemetryRef,
}: {
  telemetryRef: React.MutableRefObject<LipSyncTelemetry>;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const readyRef = useRef(0);
  const smoothOpenRef = useRef(0);
  const smoothRoundRef = useRef(0);
  const smoothSmileRef = useRef(0.25);
  const nextBlinkAtRef = useRef(3.2);
  const blinkStartRef = useRef(-1);
  const { pointer } = useThree();

  const texture = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const tex = loader.load("/images/avatar/avatar-sheet.webp");
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.generateMipmaps = false;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  }, []);

  const initialUniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uTime: { value: 0 },
      uSpeaking: { value: 0 },
      uMouthOpen: { value: 0 },
      uBlink: { value: 0 },
      uReady: { value: 0 },
      uWeightsA: { value: new THREE.Vector4(1, 0, 0, 0) },
      uWeightsB: { value: new THREE.Vector3(0, 0, 0) },
    }),
    [texture]
  );

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  useFrame((state, delta) => {
    if (readyRef.current === 0 && texture.image) {
      readyRef.current = 1;
    }
    const d = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const { mouthOpen, roundness, smile, isSpeaking, isListening } =
      telemetryRef.current;

    // Asymmetric natural lip inertia: fast vocal attack, smooth organic release
    const openRate = mouthOpen > smoothOpenRef.current ? 24 : 15;
    smoothOpenRef.current = THREE.MathUtils.lerp(
      smoothOpenRef.current,
      clamp01(mouthOpen),
      Math.min(1, d * openRate)
    );
    smoothRoundRef.current = THREE.MathUtils.lerp(
      smoothRoundRef.current,
      clamp01(roundness),
      Math.min(1, d * 12)
    );

    const idleSmileWave = 0.28 + 0.26 * Math.sin(t * 0.55);
    const targetSmile = isSpeaking
      ? Math.min(0.45, Math.max(0, smile))
      : isListening
        ? 0.62
        : idleSmileWave;
    smoothSmileRef.current = THREE.MathUtils.lerp(
      smoothSmileRef.current,
      targetSmile,
      Math.min(1, d * 4.5)
    );

    const open = smoothOpenRef.current;
    const round = smoothRoundRef.current;
    const smileAmt = smoothSmileRef.current;

    // Piecewise interpolation along neutral -> soft -> medium -> wide
    let wNeutral = 0;
    let wSoft = 0;
    let wMedium = 0;
    let wWide = 0;

    if (open < 0.28) {
      const k = open / 0.28;
      wNeutral = 1 - k;
      wSoft = k;
    } else if (open < 0.62) {
      const k = (open - 0.28) / 0.34;
      wSoft = 1 - k;
      wMedium = k;
    } else {
      const k = (open - 0.62) / 0.38;
      wMedium = 1 - k;
      wWide = k;
    }

    // Shift mid/open vowels into rounded 'o'/'u' mouth shape when roundness rises
    const roundShare = round * smoothstep(0.12, 0.45, open) * 0.85;
    const wRound = (wSoft * 0.5 + wMedium + wWide * 0.65) * roundShare;
    const scaleNonRound = 1 - roundShare;
    wSoft *= 1 - roundShare * 0.5;
    wMedium *= scaleNonRound;
    wWide *= 1 - roundShare * 0.65;

    // Blend warm smile smoothly when mouth is resting or gently speaking
    const smileShare = smileAmt * (1 - smoothstep(0.08, 0.36, open));
    const wSmile = wNeutral * smileShare;
    wNeutral *= 1 - smileShare;

    const sum = wNeutral + wSoft + wMedium + wWide + wRound + wSmile || 1;

    // Organic natural blink timing (170ms asymmetric close/open every ~3.2-5.4s)
    if (blinkStartRef.current < 0 && t >= nextBlinkAtRef.current) {
      blinkStartRef.current = t;
      nextBlinkAtRef.current = t + 3.1 + ((Math.sin(t * 17.3) + 1) * 1.15);
    }
    let blinkVal = 0;
    if (blinkStartRef.current >= 0) {
      const bt = (t - blinkStartRef.current) / 0.17;
      if (bt >= 1) {
        blinkStartRef.current = -1;
      } else {
        blinkVal = Math.sin(Math.pow(bt, 0.82) * Math.PI);
      }
    }

    const mat = materialRef.current;
    if (mat) {
      mat.uniforms.uTime.value = t;
      mat.uniforms.uMouthOpen.value = open;
      mat.uniforms.uBlink.value = blinkVal;
      mat.uniforms.uReady.value = THREE.MathUtils.lerp(
        mat.uniforms.uReady.value,
        readyRef.current,
        Math.min(1, d * 8)
      );
      mat.uniforms.uSpeaking.value = THREE.MathUtils.lerp(
        mat.uniforms.uSpeaking.value,
        isSpeaking ? 1 : 0,
        Math.min(1, d * 8)
      );
      mat.uniforms.uWeightsA.value.set(
        wNeutral / sum,
        wSoft / sum,
        wMedium / sum,
        wWide / sum
      );
      mat.uniforms.uWeightsB.value.set(wRound / sum, wSmile / sum, 0);
    }

    if (meshRef.current) {
      const convNod = isSpeaking
        ? Math.sin(t * 2.1) * 0.02 + Math.sin(t * 3.7) * open * 0.018
        : Math.sin(t * 0.8) * 0.008;
      const convTurn = isSpeaking
        ? Math.sin(t * 1.35) * 0.028
        : Math.sin(t * 0.55) * 0.012;
      const targetRotY = pointer.x * 0.08 + convTurn;
      const targetRotX = -pointer.y * 0.055 + convNod;
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        targetRotY,
        Math.min(1, d * 4.5)
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        targetRotX,
        Math.min(1, d * 4.5)
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += d * (isSpeaking ? 0.55 : 0.18);
      const scale = 1 + open * 0.035;
      ringRef.current.scale.setScalar(
        THREE.MathUtils.lerp(ringRef.current.scale.x, scale, Math.min(1, d * 12))
      );
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <planeGeometry args={[3.14, 3.14, 28, 28]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={initialUniforms}
          transparent
        />
      </mesh>

      <mesh ref={ringRef} position={[0, 0, -0.05]}>
        <ringGeometry args={[1.54, 1.58, 96]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.45}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

export default function TalkingPortraitCanvas({
  telemetryRef,
  dpr,
}: TalkingPortraitCanvasProps) {
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 4.15], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.8} />
      <PortraitMesh telemetryRef={telemetryRef} />
      <Sparkles
        count={32}
        scale={4.2}
        size={1.4}
        speed={0.25}
        opacity={0.4}
        color="#22d3ee"
      />
    </Canvas>
  );
}
