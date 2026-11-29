"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";
import { ORBIT_NODES, nodePosition } from "./nodes";

const PER_STREAM = 3;

/** Flux de particules circulant entre le noyau et les nœuds technologiques. */
export function DataStreams({ reduced = false }) {
  const particles = useRef([]);

  const streams = useMemo(
    () =>
      ORBIT_NODES.map((node) => {
        // Point d'arrivée stable : position initiale du nœud.
        const target = nodePosition(node, 0, new THREE.Vector3());
        const start = target.clone().normalize().multiplyScalar(1.95);
        const mid = start.clone().lerp(target, 0.5);
        mid.y += node.tilt * 0.9;
        const curve = new THREE.CatmullRomCurve3([start, mid, target]);
        return { id: node.id, color: node.color, curve, points: curve.getPoints(48) };
      }),
    [],
  );

  useFrame((state) => {
    if (reduced) return;
    const time = state.clock.elapsedTime;

    particles.current.forEach((mesh, index) => {
      if (!mesh) return;
      const streamIndex = Math.floor(index / PER_STREAM);
      const stream = streams[streamIndex];
      if (!stream) return;

      const offset = (index % PER_STREAM) / PER_STREAM;
      const t = (time * 0.16 + offset) % 1;
      mesh.position.copy(stream.curve.getPoint(t));

      const pulse = 0.65 + Math.sin(time * 3 + index) * 0.35;
      mesh.scale.setScalar(pulse);
    });
  });

  return (
    <group>
      {streams.map((stream) => (
        <Line
          key={stream.id}
          points={stream.points}
          color={stream.color}
          lineWidth={1}
          transparent
          opacity={0.22}
          depthWrite={false}
        />
      ))}

      {!reduced &&
        Array.from({ length: streams.length * PER_STREAM }, (_, index) => {
          const streamIndex = Math.floor(index / PER_STREAM);
          return (
            <mesh key={index} ref={(element) => (particles.current[index] = element)}>
              <sphereGeometry args={[0.035, 8, 8]} />
              <meshBasicMaterial
                color={streams[streamIndex].color}
                transparent
                opacity={0.9}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
              />
            </mesh>
          );
        })}
    </group>
  );
}

export default DataStreams;
