"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Float,
  MeshTransmissionMaterial,
  ContactShadows,
} from "@react-three/drei";
import * as THREE from "three";
import { useIsMobile, useReducedMotion } from "@/hooks/useReducedMotion";

function OrbiterIcon({
  color,
  shape,
  radius,
  speed,
  offset,
  height,
  size,
}: {
  color: string;
  shape: "ico" | "box" | "torus" | "tetra" | "octa";
  radius: number;
  speed: number;
  offset: number;
  height: number;
  size: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + offset;
    if (!ref.current) return;
    ref.current.position.set(
      Math.cos(t) * radius,
      Math.sin(t * 1.2 + offset) * height,
      Math.sin(t) * radius,
    );
    ref.current.rotation.x = t * 0.5;
    ref.current.rotation.y = t * 0.7;
  });

  const geometry = useMemo(() => {
    switch (shape) {
      case "box":
        return <boxGeometry args={[size, size, size]} />;
      case "torus":
        return <torusGeometry args={[size * 0.7, size * 0.25, 16, 48]} />;
      case "tetra":
        return <tetrahedronGeometry args={[size * 0.9]} />;
      case "octa":
        return <octahedronGeometry args={[size * 0.9, 0]} />;
      case "ico":
      default:
        return <icosahedronGeometry args={[size * 0.85, 0]} />;
    }
  }, [shape, size]);

  return (
    <mesh ref={ref} castShadow>
      {geometry}
      <meshPhysicalMaterial
        color={color}
        metalness={0.4}
        roughness={0.15}
        clearcoat={1}
        clearcoatRoughness={0.1}
        envMapIntensity={1.3}
      />
    </mesh>
  );
}

function GlassOrb({ mobile }: { mobile: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });
  const reduced = useReducedMotion();
  const { viewport } = useThree();

  // On wider viewports, push the orb to the right so the headline on the
  // left stays clean. On narrow viewports keep it centered behind the text.
  const wide = viewport.width / viewport.height > 1.05;
  const offsetX = wide ? viewport.width * 0.22 : 0;
  const orbScale = wide ? 1 : 0.85;

  useFrame((state) => {
    if (!ref.current) return;
    if (!mobile && !reduced) {
      const { pointer } = state;
      target.current.x += (pointer.x * 0.25 - target.current.x) * 0.06;
      target.current.y += (-pointer.y * 0.18 - target.current.y) * 0.06;
      ref.current.rotation.y = target.current.x;
      ref.current.rotation.x = target.current.y;
    } else {
      ref.current.rotation.y += 0.002;
    }
  });

  return (
    <group ref={ref} position={[offsetX, 0, 0]} scale={orbScale}>
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={reduced ? 0 : 0.8}>
        <mesh>
          <sphereGeometry args={[1.35, mobile ? 64 : 128, mobile ? 64 : 128]} />
          <MeshTransmissionMaterial
            samples={mobile ? 4 : 10}
            resolution={mobile ? 256 : 512}
            thickness={0.6}
            roughness={0.06}
            anisotropy={0.4}
            chromaticAberration={0.12}
            distortion={0.3}
            distortionScale={0.4}
            temporalDistortion={0.1}
            ior={1.4}
            background={new THREE.Color("#fafafa")}
            backside={!mobile}
            attenuationDistance={1}
            attenuationColor="#f0f2f5"
          />
        </mesh>
      </Float>

      {/* Orbiting tech icons — wider radius now that we have a full canvas */}
      <OrbiterIcon
        color="#6366F1"
        shape="ico"
        radius={2.4}
        speed={0.6}
        offset={0}
        height={0.5}
        size={0.34}
      />
      <OrbiterIcon
        color="#EC4899"
        shape="torus"
        radius={2.7}
        speed={-0.5}
        offset={1.7}
        height={0.6}
        size={0.4}
      />
      <OrbiterIcon
        color="#10B981"
        shape="octa"
        radius={2.3}
        speed={0.7}
        offset={3.2}
        height={0.7}
        size={0.32}
      />
      <OrbiterIcon
        color="#F59E0B"
        shape="box"
        radius={2.6}
        speed={-0.55}
        offset={4.7}
        height={0.65}
        size={0.3}
      />
      <OrbiterIcon
        color="#0EA5E9"
        shape="tetra"
        radius={2.5}
        speed={0.45}
        offset={5.9}
        height={0.55}
        size={0.34}
      />
    </group>
  );
}

export default function HeroOrb({ active = true }: { active?: boolean }) {
  const mobile = useIsMobile();

  return (
    <Canvas
      shadows={!mobile}
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6], fov: 42 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ background: "transparent" }}
      frameloop={active ? "always" : "never"}
    >
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[3, 4, 5]}
        intensity={1.2}
        castShadow={!mobile}
      />
      <Suspense fallback={null}>
        <GlassOrb mobile={mobile} />
        <Environment preset="city" />
        {!mobile && (
          <ContactShadows
            position={[0, -1.9, 0]}
            opacity={0.25}
            scale={8}
            blur={2.8}
            far={3}
            color="#a3b1c6"
          />
        )}
      </Suspense>
    </Canvas>
  );
}
