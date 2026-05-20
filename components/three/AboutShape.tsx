"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Environment,
  Float,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import * as THREE from "three";
import { useIsMobile, useReducedMotion } from "@/hooks/useReducedMotion";

function Knot({ mobile }: { mobile: boolean }) {
  const knotRef = useRef<THREE.Mesh>(null);
  const reduced = useReducedMotion();

  useFrame((_, dt) => {
    if (!knotRef.current) return;
    knotRef.current.rotation.x += dt * 0.18;
    knotRef.current.rotation.y += dt * 0.28;
  });

  return (
    <Float
      speed={1.4}
      rotationIntensity={reduced ? 0 : 0.5}
      floatIntensity={reduced ? 0 : 0.9}
    >
      <mesh ref={knotRef}>
        <torusKnotGeometry args={[0.95, 0.32, mobile ? 128 : 220, 32]} />
        <MeshTransmissionMaterial
          samples={mobile ? 4 : 8}
          resolution={mobile ? 256 : 512}
          thickness={0.45}
          roughness={0.08}
          anisotropy={0.5}
          chromaticAberration={0.18}
          distortion={0.25}
          distortionScale={0.4}
          temporalDistortion={0.08}
          ior={1.45}
          background={new THREE.Color("#fafafa")}
          backside={!mobile}
          attenuationDistance={1.2}
          attenuationColor="#eef0f5"
        />
      </mesh>
    </Float>
  );
}

function Satellites() {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += dt * 0.15;
  });

  const items: { color: string; pos: [number, number, number]; size: number }[] =
    [
      { color: "#6366F1", pos: [1.9, 0.6, 0], size: 0.18 },
      { color: "#EC4899", pos: [-1.9, -0.4, 0.4], size: 0.22 },
      { color: "#10B981", pos: [0.4, -1.7, -0.2], size: 0.16 },
      { color: "#F59E0B", pos: [-0.6, 1.7, 0.3], size: 0.2 },
    ];

  return (
    <group ref={groupRef}>
      {items.map((s, i) => (
        <mesh key={i} position={s.pos}>
          <icosahedronGeometry args={[s.size, 0]} />
          <meshPhysicalMaterial
            color={s.color}
            metalness={0.35}
            roughness={0.18}
            clearcoat={1}
            clearcoatRoughness={0.12}
            envMapIntensity={1.2}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function AboutShape({ active = true }: { active?: boolean }) {
  const mobile = useIsMobile();
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 4.5], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
      frameloop={active ? "always" : "never"}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} />
      <Suspense fallback={null}>
        <Knot mobile={mobile} />
        <Satellites />
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
