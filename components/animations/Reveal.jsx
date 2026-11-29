"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { reducedVariants } from "@/lib/motion";

/** Reveal générique au défilement, respectant prefers-reduced-motion. */
export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  amount = 0.15,
  as = "div",
}) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as] ?? motion.div;

  const variants = reduced
    ? reducedVariants
    : {
        hidden: {
          opacity: 0,
          ...(direction === "up" ? { y: 26 } : {}),
          ...(direction === "left" ? { x: -30 } : {}),
          ...(direction === "right" ? { x: 30 } : {}),
          ...(direction === "scale" ? { scale: 0.95 } : {}),
        },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
        },
      };

  return (
    <MotionTag
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={variants}
    >
      {children}
    </MotionTag>
  );
}

export default Reveal;
