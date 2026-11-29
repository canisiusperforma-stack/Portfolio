"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/** Générateur pseudo-aléatoire déterministe (évite tout décalage SSR/hydratation). */
function mulberry32(seed) {
  return function random() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Sphère neuronale : milliers de particules réparties en fibre de Fibonacci,
 * reliées par des segments courts, avec rotation lente et réaction à la souris.
 */
export function NeuralSphere({ count = 1800, reduced = false }) {
  const group = useRef(null);

  const { positions, colors, linePositions, lineColors } = useMemo(() => {
    const rand = mulberry32(2026);
    const palette = [
      new THREE.Color("#3B82F6"),
      new THREE.Color("#00E5FF"),
      new THREE.Color("#8B5CF6"),
      new THREE.Color("#F8FAFC"),
    ];

    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const points = [];

    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const ring = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = Math.PI * (3 - Math.sqrt(5)) * i;
      const radius = 2.05 + (rand() - 0.5) * 0.16;

      const x = Math.cos(theta) * ring * radius;
      const z = Math.sin(theta) * ring * radius;
      const py = y * radius;

      positions.set([x, py, z], i * 3);
      points.push(new THREE.Vector3(x, py, z));

      const color = palette[Math.floor(rand() * palette.length)];
      colors.set([color.r, color.g, color.b], i * 3);
    }

    // Connexions courtes : on relie un point à un voisin proche dans la suite.
    const segments = 260;
    const linePositions = new Float32Array(segments * 6);
    const lineColors = new Float32Array(segments * 6);

    for (let s = 0; s < segments; s += 1) {
      const i = Math.floor(rand() * (count - 14));
      const j = i + 1 + Math.floor(rand() * 12);
      const a = points[i];
      const b = points[j];

      linePositions.set([a.x, a.y, a.z, b.x, b.y, b.z], s * 6);
      lineColors.set(
        [colors[i * 3], colors[i * 3 + 1], colors[i * 3 + 2],
         colors[j * 3], colors[j * 3 + 1], colors[j * 3 + 2]],
        s * 6,
      );
    }

    return { positions, colors, linePositions, lineColors };
  }, [count]);

  useFrame((state, delta) => {
    if (!group.current || reduced) return;
    group.current.rotation.y += delta * 0.055;
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      state.pointer.y * 0.16,
      0.035,
    );
    group.current.rotation.z = THREE.MathUtils.lerp(
      group.current.rotation.z,
      -state.pointer.x * 0.1,
      0.035,
    );
  });

  return (
    <group ref={group}>
      {/* Noyau sombre pour donner de la profondeur */}
      <mesh>
        <sphereGeometry args={[1.92, 32, 32]} />
        <meshBasicMaterial color="#050B1A" transparent opacity={0.55} side={THREE.BackSide} />
      </mesh>

      {/* Coeur lumineux interne */}
      <mesh>
        <icosahedronGeometry args={[0.82, 2]} />
        <meshStandardMaterial
          color="#0B1B3A"
          emissive="#3B82F6"
          emissiveIntensity={1.1}
          wireframe
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Nuage de particules */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          vertexColors
          size={0.022}
          sizeAttenuation
          transparent
          opacity={0.92}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Réseau de connexions */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[lineColors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.24}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

export default NeuralSphere;
