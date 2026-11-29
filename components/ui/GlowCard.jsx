"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/useMediaQuery";

/** Carte avec léger effet 3D au survol (désactivé sur mobile / reduced motion). */
export function GlowCard({ children, className, glowColor = "#00E5FF", as: Tag = "div" }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 200, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 200, damping: 22 });

  const enabled = !reduced && !isMobile;

  const handlePointerMove = (event) => {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-py * 9);
    rawRotateY.set(px * 9);
  };

  const reset = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      style={
        enabled
          ? { rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }
          : undefined
      }
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
      className={cn(
        "glass relative overflow-hidden rounded-[var(--radius-card)]",
        "transition-[border-color,box-shadow] duration-300 hover:border-white/20",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-500 hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at 50% 0%, ${glowColor}14, transparent 40%)`,
        }}
        aria-hidden="true"
      />
      <Tag className="relative z-10 h-full">{children}</Tag>
    </motion.div>
  );
}

export default GlowCard;
