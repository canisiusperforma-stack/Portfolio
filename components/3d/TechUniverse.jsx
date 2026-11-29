"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

function Planet({ category, index, total, selected, onSelect, reduced }) {
  const group = useRef(null);
  const [hovered, setHovered] = useState(false);

  const angle = (index / total) * Math.PI * 2;
  const radius = 2.15 + (index % 3) * 0.6;
  const inclination = (index - (total - 1) / 2) * 0.11;
  const speed = 0.075 + index * 0.007;

  useFrame((state, delta) => {
    if (!group.current) return;
    if (reduced) {
      group.current.position.set(
        Math.cos(angle) * radius,
        inclination,
        Math.sin(angle) * radius,
      );
      return;
    }
    const t = state.clock.elapsedTime * speed + angle;
    group.current.position.set(
      Math.cos(t) * radius,
      Math.sin(t * 0.7) * 0.3 + inclination,
      Math.sin(t) * radius,
    );
    group.current.rotation.y += delta * 0.12;
  });

  const size = 0.25 + (selected ? 0.035 : 0) + (hovered ? 0.025 : 0);

  return (
    <group ref={group} position={[Math.cos(angle) * radius, inclination, Math.sin(angle) * radius]}>
      <mesh
        onClick={(event) => {
          event.stopPropagation();
          onSelect(category.id);
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <icosahedronGeometry args={[size, 2]} />
        <meshStandardMaterial
          color={category.color}
          emissive={category.color}
          emissiveIntensity={selected ? 1.15 : hovered ? 0.8 : 0.35}
          roughness={0.35}
          metalness={0.2}
        />
      </mesh>

      {/* Halo */}
      <mesh>
        <sphereGeometry args={[size * 1.75, 16, 16]} />
        <meshBasicMaterial
          color={category.color}
          transparent
          opacity={selected ? 0.14 : 0.06}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <Html
        center
        distanceFactor={9}
        zIndexRange={[2, 0]}
        style={{ pointerEvents: "none" }}
      >
        <span
          className={`whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[9px] tracking-wide backdrop-blur-sm ${
            selected ? "border-white/25 bg-void/90 text-ink" : "border-white/10 bg-void/70 text-muted"
          }`}
        >
          {category.name}
        </span>
      </Html>
    </group>
  );
}

/** Univers 3D : 6 planètes technologiques cliquables autour d'un noyau. */
export default function TechUniverse({ categories, selectedId, onSelect, reduced = false }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 2.2, 8], fov: 50 }}
      gl={{ alpha: true, antialias: false, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
      onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
    >
      <ambientLight intensity={0.8} />
      <pointLight position={[3, 3, 4]} intensity={40} color="#00E5FF" distance={20} />
      <pointLight position={[-3, -2, 3]} intensity={30} color="#8B5CF6" distance={20} />

      {/* Noyau */}
      <mesh>
        <icosahedronGeometry args={[0.5, 1]} />
        <meshStandardMaterial
          color="#0B1020"
          emissive="#3B82F6"
          emissiveIntensity={0.9}
          wireframe
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.9, 20, 20]} />
        <meshBasicMaterial
          color="#3B82F6"
          transparent
          opacity={0.07}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Orbites */}
      {categories.map((category, index) => {
        const radius = 2.15 + (index % 3) * 0.6;
        const inclination = (index - (categories.length - 1) / 2) * 0.11;
        return (
          <mesh
            key={`orbit-${category.id}`}
            rotation={[Math.PI / 2 + inclination * 0.5, 0, 0]}
          >
            <torusGeometry args={[radius, 0.005, 6, 96]} />
            <meshBasicMaterial
              color={category.color}
              transparent
              opacity={selectedId === category.id ? 0.32 : 0.12}
              depthWrite={false}
            />
          </mesh>
        );
      })}

      {categories.map((category, index) => (
        <Planet
          key={category.id}
          category={category}
          index={index}
          total={categories.length}
          selected={selectedId === category.id}
          onSelect={onSelect}
          reduced={reduced}
        />
      ))}
    </Canvas>
  );
}
