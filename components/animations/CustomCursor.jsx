"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useIsDesktop, useMediaQuery } from "@/hooks/useMediaQuery";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Curseur personnalisé — desktop, souris fine uniquement.
 * Désactivé automatiquement sur tactile et si prefers-reduced-motion est actif.
 */
export function CustomCursor() {
  const isDesktop = useIsDesktop();
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)", false);
  const reduced = usePrefersReducedMotion();

  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 26, mass: 0.35 });
  const ringY = useSpring(y, { stiffness: 320, damping: 26, mass: 0.35 });

  // Valeur dérivée : aucun état synchronisé inutile dans un effet.
  const enabled = isDesktop && finePointer && !reduced;

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add("custom-cursor-active");

    const handleMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = event.target;
      const isInteractive =
        target instanceof Element &&
        Boolean(target.closest("a, button, [data-cursor='interactive']"));
      setInteractive(isInteractive);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      root.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999]">
      <motion.div
        className="-ml-1 -mt-1 h-2 w-2 rounded-full bg-cyan-glow shadow-[0_0_12px_#00E5FF]"
        style={{ x, y }}
        animate={{ opacity: visible ? 1 : 0, scale: interactive ? 0.3 : 1 }}
        transition={{ duration: 0.18 }}
      />
      <motion.div
        className="-ml-[18px] -mt-[18px] h-9 w-9 rounded-full border border-cyan-glow/45"
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: interactive ? 1.7 : 1,
          backgroundColor: interactive ? "rgba(0,229,255,0.08)" : "rgba(0,229,255,0)",
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      />
    </div>
  );
}

export default CustomCursor;
