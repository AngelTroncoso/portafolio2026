"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import type { CoreMode } from "./CSSNeuralFallback";

interface NeuralDataCoreProps {
  mode: CoreMode;
  dpr: [number, number];
  particleCount: number;
  enableBloom: boolean;
}

const MODE_CONFIG: Record<
  CoreMode,
  {
    coreColor: string;
    emissive: string;
    ringAColor: string;
    ringBColor: string;
    speed: number;
    coreDetail: number;
  }
> = {
  neural: {
    coreColor: "#22d3ee",
    emissive: "#8b5cf6",
    ringAColor: "#22d3ee",
    ringBColor: "#a78bfa",
    speed: 0.42,
    coreDetail: 2,
  },
  bi: {
    coreColor: "#38bdf8",
    emissive: "#10b981",
    ringAColor: "#38bdf8",
    ringBColor: "#10b981",
    speed: 0.28,
    coreDetail: 1,
  },
  spatial: {
    coreColor: "#10b981",
    emissive: "#22d3ee",
    ringAColor: "#34d399",
    ringBColor: "#22d3ee",
    speed: 0.36,
    coreDetail: 3,
  },
};

function CameraRig() {
  const { camera, pointer } = useThree();
  const targetVec = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    const safeDelta = Math.min(delta, 0.05);
    targetVec.set(pointer.x * 0.55, pointer.y * 0.35, 5.4);
    camera.position.lerp(targetVec, safeDelta * 2.8);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function OrbitalParticleField({
  count,
  color,
}: {
  count: number;
  color: string;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, material } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic golden-spiral spherical distribution with subtle depth variance
      const t = (i + 0.5) / count;
      const inclination = Math.acos(1 - 2 * t);
      const azimuth = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.05 + ((i * 7) % 13) * 0.085;

      positions[i * 3] = radius * Math.sin(inclination) * Math.cos(azimuth);
      positions[i * 3 + 1] = radius * Math.sin(inclination) * Math.sin(azimuth);
      positions[i * 3 + 2] = radius * Math.cos(inclination);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.032,
      color: new THREE.Color(color),
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    return { geometry: geo, material: mat };
  }, [count, color]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const d = Math.min(delta, 0.05);
    pointsRef.current.rotation.y += d * 0.09;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.14;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

function CoreAssembly({
  mode,
  particleCount,
}: {
  mode: CoreMode;
  particleCount: number;
}) {
  const cfg = MODE_CONFIG[mode];
  const innerRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const nodeGroupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (innerRef.current) {
      innerRef.current.rotation.y += d * cfg.speed;
      innerRef.current.rotation.x += d * (cfg.speed * 0.45);
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= d * (cfg.speed * 0.55);
      cageRef.current.rotation.z += d * 0.12;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += d * 0.32;
      ringARef.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.4) * 0.12;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= d * 0.24;
      ringBRef.current.rotation.y = Math.PI / 3 + Math.cos(t * 0.35) * 0.1;
    }
    if (nodeGroupRef.current) {
      nodeGroupRef.current.rotation.y += d * 0.22;
    }
  });

  return (
    <>
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.35}>
        <group>
          {/* Inner glowing core */}
          <mesh ref={innerRef}>
            <icosahedronGeometry args={[0.92, cfg.coreDetail]} />
            <meshStandardMaterial
              color={cfg.coreColor}
              emissive={cfg.emissive}
              emissiveIntensity={0.9}
              roughness={0.2}
              metalness={0.8}
              flatShading
            />
          </mesh>

          {/* Outer holographic wireframe lattice */}
          <mesh ref={cageRef}>
            <icosahedronGeometry args={[1.38, 1]} />
            <meshStandardMaterial
              color={cfg.ringAColor}
              emissive={cfg.coreColor}
              emissiveIntensity={0.65}
              wireframe
              transparent
              opacity={0.42}
            />
          </mesh>

          {/* Telemetry Ring A */}
          <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.2, 0]}>
            <torusGeometry args={[1.82, 0.015, 16, 96]} />
            <meshStandardMaterial
              color={cfg.ringAColor}
              emissive={cfg.ringAColor}
              emissiveIntensity={1.2}
              transparent
              opacity={0.8}
            />
          </mesh>

          {/* Telemetry Ring B */}
          <mesh ref={ringBRef} rotation={[-Math.PI / 3, 0.4, 0]}>
            <torusGeometry args={[2.16, 0.012, 16, 96]} />
            <meshStandardMaterial
              color={cfg.ringBColor}
              emissive={cfg.ringBColor}
              emissiveIntensity={1.1}
              transparent
              opacity={0.65}
            />
          </mesh>

          {/* Satellite nodes representing GitHub, HuggingFace & Power BI pillars */}
          <group ref={nodeGroupRef}>
            {[
              [1.82, 0, 0],
              [-1.4, 1.15, 0.45],
              [0.35, -1.55, 1.1],
            ].map((pos, idx) => (
              <mesh key={idx} position={pos as [number, number, number]}>
                <octahedronGeometry args={[0.09, 0]} />
                <meshStandardMaterial
                  color={idx === 1 ? cfg.ringBColor : cfg.ringAColor}
                  emissive={idx === 1 ? cfg.ringBColor : cfg.ringAColor}
                  emissiveIntensity={1.6}
                />
              </mesh>
            ))}
          </group>
        </group>
      </Float>

      <OrbitalParticleField count={particleCount} color={cfg.coreColor} />

      <Sparkles
        count={48}
        scale={5.2}
        size={1.7}
        speed={0.3}
        opacity={0.45}
        color={cfg.ringBColor}
      />
    </>
  );
}

export default function NeuralDataCore({
  mode,
  dpr,
  particleCount,
  enableBloom,
}: NeuralDataCoreProps) {
  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 5.4], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 5, 5]} intensity={1.1} color="#e0f2fe" />
      <pointLight position={[-4, -3, 3]} intensity={1.4} color="#8b5cf6" />
      <pointLight position={[4, 2, -2]} intensity={1.2} color="#22d3ee" />

      <CameraRig />
      <CoreAssembly mode={mode} particleCount={particleCount} />

      {enableBloom && (
        <EffectComposer multisampling={0}>
          <Bloom
            luminanceThreshold={0.78}
            mipmapBlur
            intensity={0.48}
          />
        </EffectComposer>
      )}
    </Canvas>
  );
}
