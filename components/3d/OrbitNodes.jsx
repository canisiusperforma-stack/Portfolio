"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Html } from "@react-three/drei";
import * as THREE from "three";
import { ORBIT_NODES, nodePosition } from "./nodes";

function OrbitNode({ node, index, reduced }) {
  const group = useRef(null);

  useFrame((state) => {
    if (!group.current) return;
    if (reduced) {
      nodePosition(node, 0, group.current.position);
      return;
    }
    nodePosition(node, state.clock.elapsedTime, group.current.position);
  });

  const visual = (
    <>
      {/* Halo */}
      <mesh>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial
          color={node.color}
          transparent
          opacity={0.1}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Noyeu */}
      <mesh>
        <octahedronGeometry args={[0.14, 0]} />
        <meshStandardMaterial
          color={node.color}
          emissive={node.color}
          emissiveIntensity={1.6}
          roughness={0.25}
        />
      </mesh>

      <Html
        center
        distanceFactor={8.5}
        zIndexRange={[2, 0]}
        style={{ pointerEvents: "none" }}
      >
        <span
          className="whitespace-nowrap rounded-full border border-white/10 bg-void/80 px-2.5 py-1 font-mono text-[9px] tracking-widest uppercase backdrop-blur-sm"
          style={{ color: node.color }}
        >
          {node.label}
        </span>
      </Html>
    </>
  );

  return (
    <group ref={group}>
      {reduced ? (
        visual
      ) : (
        <Float speed={1.2 + index * 0.15} rotationIntensity={0.5} floatIntensity={0.45}>
          {visual}
        </Float>
      )}
    </group>
  );
}

export function OrbitNodes({ reduced = false }) {
  return (
    <group>
      {ORBIT_NODES.map((node, index) => (
        <OrbitNode key={node.id} node={node} index={index} reduced={reduced} />
      ))}
    </group>
  );
}

export default OrbitNodes;
