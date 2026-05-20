"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function PaperPlane({
  position,
  delay,
  color,
}: {
  position: [number, number, number];
  delay: number;
  color: string;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() + delay;
    ref.current.position.x = position[0] + Math.sin(t * 0.4) * 0.6;
    ref.current.position.y = position[1] + Math.cos(t * 0.3) * 0.4;
    ref.current.rotation.z = Math.sin(t * 0.5) * 0.2;
    ref.current.rotation.y = Math.cos(t * 0.3) * 0.4;
  });

  const geom = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const verts = new Float32Array([
      0, 0, 0.6, // tip
      -0.4, 0, -0.4,
      0.4, 0, -0.4,
      0, 0.05, -0.2, // ridge
    ]);
    g.setAttribute("position", new THREE.BufferAttribute(verts, 3));
    g.setIndex([0, 1, 3, 0, 3, 2, 1, 2, 3]);
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <group ref={ref} position={position}>
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.4}>
        <mesh geometry={geom} scale={0.7}>
          <meshStandardMaterial
            color={color}
            metalness={0.2}
            roughness={0.4}
            side={THREE.DoubleSide}
          />
        </mesh>
      </Float>
    </group>
  );
}

export default function PaperPlanes({
  active = true,
}: { active?: boolean } = {}) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 5], fov: 50 }}
      style={{ background: "transparent" }}
      gl={{ antialias: true, alpha: true }}
      frameloop={active ? "always" : "never"}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 5, 4]} intensity={0.9} />
      <Suspense fallback={null}>
        <PaperPlane position={[-2.5, 1, 0]} delay={0} color="#6366F1" />
        <PaperPlane position={[2.2, -0.4, -1]} delay={1.6} color="#EC4899" />
        <PaperPlane position={[0.4, 1.5, -2]} delay={3.2} color="#10B981" />
        <PaperPlane position={[-1.4, -1.2, -1.6]} delay={4.5} color="#F59E0B" />
      </Suspense>
    </Canvas>
  );
}
