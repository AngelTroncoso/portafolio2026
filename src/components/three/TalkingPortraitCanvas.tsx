"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

export interface LipSyncTelemetry {
  mouthOpen: number;
  mouthWidth: number;
  isSpeaking: boolean;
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
    float breath = sin(uTime * 1.45) * 0.005 * (1.0 - uv.y);
    pos.z += breath * (1.0 + uSpeaking * 0.35);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform float uMouthOpen;
  uniform float uMouthWidth;
  uniform float uBlink;
  uniform float uSpeaking;

  // Calibrated UV coordinates on public/images/angel-portrait-cutout.png (400x400)
  const vec2 MOUTH_CENTER = vec2(0.510, 0.382);
  const float MOUTH_HALF_W = 0.084;
  const vec2 LEFT_EYE = vec2(0.405, 0.625);
  const vec2 RIGHT_EYE = vec2(0.625, 0.625);

  float eyeBlinkMask(vec2 uv, vec2 center) {
    vec2 d = (uv - center) / vec2(0.056, 0.025);
    return smoothstep(1.0, 0.25, dot(d, d));
  }

  void main() {
    vec2 uv = vUv;
    float openAmt = clamp(uMouthOpen, 0.0, 1.0);

    // 1. Continuous C0/C1 elliptical mouth & jaw articulation (zero sharp cuts)
    float dx = uv.x - MOUTH_CENTER.x;
    float dy = uv.y - MOUTH_CENTER.y;

    float horizBell = exp(-pow(dx / MOUTH_HALF_W, 2.0) * 1.4);
    float lowerOpen = openAmt * 0.0145 * horizBell;
    float upperOpen = openAmt * 0.0045 * horizBell;

    // Gentle horizontal lip corner movement during speech
    float cornerStretch = uMouthWidth * 0.008 * exp(-pow(dy / 0.04, 2.0)) * horizBell;

    vec2 sampleUv = uv;
    sampleUv.x -= sign(dx) * cornerStretch * smoothstep(0.0, 0.075, abs(dx));

    float midY = 0.5 * (upperOpen - lowerOpen);
    float halfH = 0.5 * (upperOpen + lowerOpen);

    if (openAmt > 0.01) {
      if (dy >= upperOpen) {
        float distAbove = dy - upperOpen;
        float upperEnv = exp(-pow(distAbove / 0.042, 2.0));
        sampleUv.y -= upperOpen * upperEnv;
      } else if (dy <= -lowerOpen) {
        float distBelow = (-lowerOpen) - dy;
        float jawEnv = exp(-pow(distBelow / 0.145, 2.0)) * exp(-pow(dx / 0.165, 2.0));
        sampleUv.y += lowerOpen * jawEnv;
      } else {
        // Continuous mapping across the lip seam so upper/lower lips never tear
        float safeHalfH = max(0.0005, halfH);
        float normY = clamp((dy - midY) / safeHalfH, -1.0, 1.0);
        sampleUv.y = MOUTH_CENTER.y + normY * 0.0018;
      }
    }

    // 2. Sample clean cutout RGBA portrait
    vec4 baseTex = texture2D(uTexture, clamp(sampleUv, 0.002, 0.998));
    vec3 portraitCol = baseTex.rgb;

    // 3. Natural blinking via eyelid sample blend
    float blinkL = eyeBlinkMask(uv, LEFT_EYE);
    float blinkR = eyeBlinkMask(uv, RIGHT_EYE);
    float blinkMask = clamp(max(blinkL, blinkR) * uBlink, 0.0, 1.0);

    if (blinkMask > 0.01) {
      vec2 lidSampleUv = clamp(sampleUv + vec2(0.0, 0.025), 0.002, 0.998);
      vec3 lidColor = texture2D(uTexture, lidSampleUv).rgb * 0.94;
      portraitCol = mix(portraitCol, lidColor, blinkMask * 0.9);
    }

    // 4. Organic dark oral-cavity shading inside the elliptical aperture (NO white blocks)
    if (openAmt > 0.03) {
      float safeHalfH = max(0.0022, halfH);
      float ellipseR = length(vec2(dx / (MOUTH_HALF_W * 0.92), (dy - midY) / safeHalfH));
      float cavityMask = smoothstep(1.05, 0.25, ellipseR) * smoothstep(0.03, 0.22, openAmt);
      vec3 warmCavity = vec3(0.11, 0.042, 0.042);
      portraitCol = mix(portraitCol, warmCavity, cavityMask * 0.86);

      // Subtle chin shadow beneath lower lip as jaw drops
      float chinShadow = exp(-pow((dy + lowerOpen + 0.012) / 0.018, 2.0)) * horizBell * openAmt;
      portraitCol *= (1.0 - chinShadow * 0.14);
    }

    // 5. Composite over futuristic obsidian cosmic portal (zero white studio background)
    float portalDist = length(uv - vec2(0.5, 0.5));
    vec3 bgTop = vec3(0.035, 0.055, 0.12);
    vec3 bgBot = vec3(0.02, 0.03, 0.075);
    vec3 cosmicBg = mix(bgBot, bgTop, uv.y);

    // Subtle radial aura behind head silhouette
    float aura = exp(-pow(portalDist / 0.34, 2.0)) * (0.28 + uSpeaking * 0.18);
    vec3 auraCol = mix(vec3(0.133, 0.827, 0.933), vec3(0.545, 0.361, 0.965), 0.45);
    cosmicBg += auraCol * aura * 0.45;

    float fgAlpha = smoothstep(0.10, 0.88, baseTex.a);
    vec3 col = mix(cosmicBg, portraitCol, fgAlpha);

    // Soft circular portal clip & reactive cyan/violet rim
    float portalAlpha = smoothstep(0.478, 0.448, portalDist);
    float rim = smoothstep(0.478, 0.458, portalDist) * smoothstep(0.428, 0.455, portalDist);
    vec3 rimCol = mix(
      vec3(0.133, 0.827, 0.933),
      vec3(0.545, 0.361, 0.965),
      0.5 + 0.5 * sin(uTime * 1.6 + uv.x * 4.0)
    );
    col += rimCol * rim * (0.68 + uSpeaking * 0.7 + openAmt * 0.55);

    // Subtle holographic scanline shimmer over background only
    float scan = sin(uv.y * 200.0 + uTime * 2.5) * 0.010 * (1.0 - fgAlpha * 0.65);
    col += rimCol * scan;

    gl_FragColor = vec4(col, portalAlpha);
  }
`;

function PortraitMesh({
  telemetryRef,
}: {
  telemetryRef: React.MutableRefObject<LipSyncTelemetry>;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { pointer } = useThree();

  const texture = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const tex = loader.load("/images/angel-portrait-cutout.png");
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
  }, []);

  const initialUniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uTime: { value: 0 },
      uMouthOpen: { value: 0 },
      uMouthWidth: { value: 0 },
      uBlink: { value: 0 },
      uSpeaking: { value: 0 },
    }),
    [texture]
  );

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const { mouthOpen, mouthWidth, isSpeaking } = telemetryRef.current;

    const mat = materialRef.current;
    if (mat) {
      mat.uniforms.uTime.value = t;
      mat.uniforms.uMouthOpen.value = THREE.MathUtils.lerp(
        mat.uniforms.uMouthOpen.value,
        mouthOpen,
        d * 20
      );
      mat.uniforms.uMouthWidth.value = THREE.MathUtils.lerp(
        mat.uniforms.uMouthWidth.value,
        mouthWidth,
        d * 14
      );
      mat.uniforms.uSpeaking.value = THREE.MathUtils.lerp(
        mat.uniforms.uSpeaking.value,
        isSpeaking ? 1 : 0,
        d * 8
      );

      const cycle = t % 4.2;
      const blinkVal =
        cycle > 3.95 ? Math.sin(((cycle - 3.95) / 0.22) * Math.PI) : 0;
      mat.uniforms.uBlink.value = Math.max(0, blinkVal);
    }

    if (meshRef.current) {
      const targetRotY =
        pointer.x * 0.14 + (isSpeaking ? Math.sin(t * 2.2) * 0.032 : 0);
      const targetRotX =
        -pointer.y * 0.09 + (isSpeaking ? Math.cos(t * 1.8) * 0.022 : 0);
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        targetRotY,
        d * 4.5
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        targetRotX,
        d * 4.5
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += d * (isSpeaking ? 0.55 : 0.18);
      const scale = 1 + mouthOpen * 0.04;
      ringRef.current.scale.setScalar(
        THREE.MathUtils.lerp(ringRef.current.scale.x, scale, d * 12)
      );
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <planeGeometry args={[3.12, 3.12, 24, 24]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={initialUniforms}
          transparent
        />
      </mesh>

      <mesh ref={ringRef} position={[0, 0, -0.05]}>
        <ringGeometry args={[1.53, 1.57, 96]} />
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
