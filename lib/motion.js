/**
 * Vocabulaire d'animation partagé — Framer Motion.
 * Données pures : aucun hook ici, pour rester importable côté serveur.
 */

export const EASE_OUT = [0.22, 1, 0.36, 1];
export const EASE_SMOOTH = [0.65, 0, 0.35, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

export const fadeDown = {
  hidden: { opacity: 0, y: -24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: EASE_OUT } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export const slideInLeft = {
  hidden: { opacity: 0, x: -36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.06 },
  },
};

/** Variantes « neutres » utilisées quand prefers-reduced-motion est actif. */
export const reducedVariants = {
  hidden: { opacity: 1, y: 0, x: 0, scale: 1 },
  visible: { opacity: 1, y: 0, x: 0, scale: 1, transition: { duration: 0 } },
};

/** Sélectionne les variantes selon la préférence utilisateur. */
export function pickVariants(variants, reduced) {
  return reduced ? reducedVariants : variants;
}

/** Props de reveal standard pour une section. */
export function revealProps(reduced, amount = 0.2) {
  return {
    initial: "hidden",
    whileInView: "visible",
    viewport: { once: true, amount },
    variants: reduced ? reducedVariants : fadeUp,
  };
}
