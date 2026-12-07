"use client";

import { isValidElement, useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary:
    "bg-gradient-to-r from-electric to-cyan-glow text-void font-semibold shadow-[0_10px_40px_-12px_rgba(0,229,255,0.65)] hover:shadow-[0_14px_50px_-10px_rgba(0,229,255,0.8)]",
  secondary:
    "glass text-ink font-medium hover:border-cyan-glow/40 hover:bg-white/[0.07]",
  ghost:
    "border border-transparent text-muted hover:text-ink hover:border-white/10",
};

/**
 * Bouton magnétique (desktop) avec variantes visuelles.
 * Accepte `href` (interne ou externe) ou `onClick`.
 */
export function GlowButton({
  children,
  href,
  onClick,
  variant = "primary",
  icon: Icon,
  iconPosition = "right",
  external = false,
  download = false,
  className,
  ariaLabel,
  type = "button",
  disabled = false,
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 });

  const handlePointerMove = (event) => {
    if (reduced || !ref.current || event.pointerType === "touch") return;
    const rect = ref.current.getBoundingClientRect();
    rawX.set((event.clientX - rect.left - rect.width / 2) * 0.22);
    rawY.set((event.clientY - rect.top - rect.height / 2) * 0.22);
  };

  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const classes = cn(
    "group relative inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm tracking-wide transition-colors duration-300 will-change-transform",
    "disabled:cursor-not-allowed disabled:opacity-50",
    VARIANTS[variant] ?? VARIANTS.primary,
    className,
  );

  const motionStyle = reduced ? undefined : { x, y };

  // L'icône peut être un composant (côté client) ou un élément React
  // (sérialisable depuis un composant serveur).
  const iconNode = isValidElement(Icon) ? (
    Icon
  ) : Icon ? (
    <Icon
      className={cn(
        "relative z-10 h-4 w-4 transition-transform duration-300",
        !reduced && "group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
      )}
      aria-hidden="true"
    />
  ) : null;

  const content = (
    <>
      <span className="relative z-10 whitespace-nowrap">{children}</span>
      {iconNode}
    </>
  );

  if (href) {
    // `download` exige une vraie ancre : Next.js Link intercepterait le clic.
    const internal = !download && (href.startsWith("/") || href.startsWith("#"));

    return (
      <motion.span
        ref={ref}
        style={motionStyle}
        onPointerMove={handlePointerMove}
        onPointerLeave={reset}
        className="inline-block"
      >
        {internal ? (
          <Link href={href} className={classes} aria-label={ariaLabel}>
            {content}
          </Link>
        ) : (
          <a
            href={href}
            className={classes}
            aria-label={ariaLabel}
            {...(download ? { download: true } : {})}
            {...(external && !download ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {content}
          </a>
        )}
      </motion.span>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      style={motionStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      className={classes}
    >
      {content}
    </motion.button>
  );
}

export default GlowButton;
