"use client";

import { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Billboard, OrbitControls, Text } from "@react-three/drei";
import * as THREE from "three";
import {
  categoryMeta,
  skills as allSkills,
  type Skill,
} from "@/lib/data";
import { useIsMobile } from "@/hooks/useReducedMotion";

interface Props {
  onSelect?: (s: Skill) => void;
  selected?: string | null;
  active?: boolean;
}

function fibonacciSphere(samples: number, radius: number) {
  const pts: [number, number, number][] = [];
  const phi = Math.PI * (Math.sqrt(5) - 1); // golden angle
  for (let i = 0; i < samples; i++) {
    const y = 1 - (i / (samples - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    pts.push([x * radius, y * radius, z * radius]);
  }
  return pts;
}

function Tag({
  position,
  skill,
  selected,
  onSelect,
}: {
  position: [number, number, number];
  skill: Skill;
  selected: boolean;
  onSelect?: (s: Skill) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const meta = categoryMeta[skill.category];
  const [hover, setHover] = useState(false);

  useFrame(() => {
    if (!groupRef.current) return;
    const target = hover || selected ? 1.18 : 1;
    groupRef.current.scale.lerp(new THREE.Vector3(target, target, target), 0.12);
  });

  return (
    <group ref={groupRef} position={position}>
      <Billboard>
        <mesh
          onPointerOver={(e) => {
            e.stopPropagation();
            setHover(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHover(false);
            document.body.style.cursor = "";
          }}
          onClick={(e) => {
            e.stopPropagation();
            onSelect?.(skill);
          }}
        >
          <planeGeometry args={[Math.max(skill.name.length * 0.16, 0.7), 0.42]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.0} />
        </mesh>
        <mesh position={[0, 0, -0.001]}>
          <circleGeometry args={[0.06, 24]} />
          <meshBasicMaterial color={meta.hex} />
        </mesh>
        <Text
          position={[0.18, 0, 0]}
          fontSize={0.2}
          color="#0A0A0A"
          anchorX="left"
          anchorY="middle"
          maxWidth={3}
          outlineWidth={0.005}
          outlineColor="#ffffff"
        >
          {skill.name}
        </Text>
      </Billboard>
    </group>
  );
}

function GalaxyContent({ onSelect, selected }: Props) {
  const groupRef = useRef<THREE.Group>(null);
  const positions = useMemo(
    () => fibonacciSphere(allSkills.length, 2.6),
    [],
  );

  useFrame((_, dt) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += dt * 0.07;
    groupRef.current.rotation.x =
      Math.sin(performance.now() * 0.0003) * 0.12;
  });

  return (
    <group ref={groupRef}>
      {allSkills.map((s, i) => (
        <Tag
          key={s.name}
          position={positions[i]}
          skill={s}
          selected={selected === s.name}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}

export default function SkillsGalaxy({
  onSelect,
  selected,
  active = true,
}: Props) {
  const mobile = useIsMobile();
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6.5], fov: 42 }}
      style={{ background: "transparent" }}
      gl={{ antialias: true, alpha: true }}
      frameloop={active ? "always" : "never"}
    >
      <ambientLight intensity={1.1} />
      <Suspense fallback={null}>
        <GalaxyContent onSelect={onSelect} selected={selected} />
      </Suspense>
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate={!mobile}
        autoRotateSpeed={0.6}
        rotateSpeed={0.6}
      />
    </Canvas>
  );
}
