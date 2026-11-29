"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import { NeuralSphere } from "./NeuralSphere";
import { OrbitNodes } from "./OrbitNodes";
import { DataStreams } from "./DataStreams";

/** Parallaxe globale suivant le pointeur. */
function Rig({ children, reduced }) {
  const group = useRef(null);

  useFrame((state) => {
    if (!group.current || reduced) return;
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      state.pointer.x * 0.12,
      0.03,
    );
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -state.pointer.y * 0.08,
      0.03,
    );
  });

  return <group ref={group}>{children}</group>;
}

/**
 * Scène WebGL du Hero. Chargée dynamiquement (ssr: false) pour ne pas
 * alourdir le premier rendu serveur.
 */
export default function NeuralScene({ reduced = false }) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 7.6], fov: 48 }}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <ambientLight intensity={0.85} />
      <pointLight position={[4, 3, 5]} intensity={45} color="#00E5FF" distance={22} />
      <pointLight position={[-4, -2, 3]} intensity={35} color="#8B5CF6" distance={22} />
      <pointLight position={[0, 0, -4]} intensity={20} color="#3B82F6" distance={18} />

      {!reduced && <Stars radius={18} depth={10} count={450} factor={2.4} saturation={0} fade speed={0.4} />}

      <Rig reduced={reduced}>
        <NeuralSphere count={1800} reduced={reduced} />
        <OrbitNodes reduced={reduced} />
        <DataStreams reduced={reduced} />
      </Rig>
    </Canvas>
  );
}
