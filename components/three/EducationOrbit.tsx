"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import * as THREE from "three";
import { useIsMobile, useReducedMotion } from "@/hooks/useReducedMotion";

function Ring({
  radius,
  tube,
  color,
  tilt,
  speed,
}: {
  radius: number;
  tube: number;
  color: string;
  tilt: [number, number, number];
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.z += dt * speed;
  });
  return (
    <mesh ref={ref} rotation={tilt}>
      <torusGeometry args={[radius, tube, 24, 96]} />
      <meshPhysicalMaterial
        color={color}
        metalness={0.55}
        roughness={0.18}
        clearcoat={1}
        clearcoatRoughness={0.12}
        envMapIntensity={1.25}
      />
    </mesh>
  );
}

function Caps() {
  const groupRef = useRef<THREE.Group>(null);
  const reduced = useReducedMotion();
  useFrame((_, dt) => {
    if (!groupRef.current) return;
    if (!reduced) groupRef.current.rotation.y += dt * 0.18;
  });
  return (
    <group ref={groupRef}>
      {/* Central dodecahedron — the "cap" stand-in */}
      <Float
        speed={1.2}
        rotationIntensity={reduced ? 0 : 0.6}
        floatIntensity={reduced ? 0 : 0.6}
      >
        <mesh>
          <dodecahedronGeometry args={[0.9, 0]} />
          <meshPhysicalMaterial
            color="#ffffff"
            metalness={0.2}
            roughness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.08}
            envMapIntensity={1.4}
          />
        </mesh>
      </Float>

      {/* Three orbiting rings — one per credential */}
      <Ring
        radius={1.7}
        tube={0.05}
        color="#6366F1"
        tilt={[Math.PI / 2.6, 0.4, 0]}
        speed={0.35}
      />
      <Ring
        radius={2.05}
        tube={0.045}
        color="#EC4899"
        tilt={[Math.PI / 2, 0, 0]}
        speed={-0.28}
      />
      <Ring
        radius={2.4}
        tube={0.04}
        color="#10B981"
        tilt={[Math.PI / 3, -0.5, 0.3]}
        speed={0.22}
      />
    </group>
  );
}

export default function EducationOrbit({
  active = true,
}: { active?: boolean } = {}) {
  const mobile = useIsMobile();
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5.5], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ background: "transparent" }}
      frameloop={active ? "always" : "never"}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={1.15} />
      <Suspense fallback={null}>
        <Caps />
        <Environment preset={mobile ? "apartment" : "city"} />
      </Suspense>
    </Canvas>
  );
}
