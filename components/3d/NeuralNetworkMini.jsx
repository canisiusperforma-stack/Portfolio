"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function seeded(seed) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

/** Réseau neuronal compact : deux lobes reliés, rotation douce. */
function Network({ reduced }) {
  const group = useRef(null);

  const { positions, colors, lines } = useMemo(() => {
    const rand = seeded(77);
    const count = 150;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const points = [];
    const palette = [new THREE.Color("#3B82F6"), new THREE.Color("#00E5FF"), new THREE.Color("#8B5CF6")];

    for (let i = 0; i < count; i += 1) {
      // Deux lobes : forme évocatrice d'un réseau / cerveau numérique.
      const lobe = i % 2 === 0 ? -1 : 1;
      const u = rand() * Math.PI * 2;
      const v = rand() * Math.PI;
      const r = 1.15 + rand() * 0.25;
      const x = lobe * 0.75 + Math.sin(v) * Math.cos(u) * r * 0.72;
      const y = Math.cos(v) * r * 0.85;
      const z = Math.sin(v) * Math.sin(u) * r * 0.7;
      positions.set([x, y, z], i * 3);
      points.push(new THREE.Vector3(x, y, z));
      const c = palette[Math.floor(rand() * palette.length)];
      colors.set([c.r, c.g, c.b], i * 3);
    }

    const segments = 170;
    const lineData = new Float32Array(segments * 6);
    for (let s = 0; s < segments; s += 1) {
      const i = Math.floor(rand() * (count - 1));
      const j = Math.floor(rand() * (count - 1));
      const a = points[i];
      const b = points[j];
      if (a.distanceTo(b) > 1.15) {
        s -= 1;
        continue;
      }
      lineData.set([a.x, a.y, a.z, b.x, b.y, b.z], s * 6);
    }
    return { positions, colors, lines: lineData };
  }, []);

  useFrame((state, delta) => {
    if (!group.current || reduced) return;
    group.current.rotation.y += delta * 0.09;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      state.pointer.y * 0.12,
      0.03,
    );
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          vertexColors
          size={0.045}
          transparent
          opacity={0.9}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color="#3B82F6"
          transparent
          opacity={0.2}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

/** Scènesecond About — chargée dynamiquement, sans WebGL sur mobile. */
export default function NeuralNetworkMini({ reduced = false }) {
  return (
    <Canvas
      dpr={[1, 1.4]}
      camera={{ position: [0, 0, 5.2], fov: 50 }}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <ambientLight intensity={0.7} />
      <Network reduced={reduced} />
    </Canvas>
  );
}
