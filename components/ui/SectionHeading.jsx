"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE_OUT, fadeUp, reducedVariants, staggerContainer } from "@/lib/motion";

/** Titre de section animé : eyebrow, titre, description et trait lumineux. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  titleClassName,
}) {
  const reduced = useReducedMotion();
  const variants = reduced ? reducedVariants : fadeUp;
  const group = reduced ? reducedVariants : staggerContainer;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={group}
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        align === "right" && "ml-auto text-right",
        className,
      )}
    >
      {eyebrow && (
        <motion.div variants={variants} className="mb-4 flex items-center gap-3">
          {align !== "center" && (
            <span className="h-px w-8 bg-cyan-glow/70" aria-hidden="true" />
          )}
          <span className="eyebrow">{eyebrow}</span>
        </motion.div>
      )}

      <motion.h2
        variants={variants}
        className={cn(
          "font-display text-3xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-4xl md:text-5xl",
          titleClassName,
        )}
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          variants={variants}
          className="mt-5 text-base leading-relaxed text-muted md:text-lg"
        >
          {description}
        </motion.p>
      )}

      {!reduced && (
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.25 }}
          className={cn(
            "mt-8 h-px w-24 origin-left bg-gradient-to-r from-electric via-cyan-glow to-transparent",
            align === "center" && "mx-auto origin-center",
            align === "right" && "ml-auto origin-right",
          )}
          aria-hidden="true"
        />
      )}
    </motion.div>
  );
}

export default SectionHeading;
