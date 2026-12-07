"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { GlowButton } from "@/components/ui/GlowButton";
import { LightOrb } from "@/components/3d/LightOrb";
import { useIsMobile } from "@/hooks/useMediaQuery";

/** Scène WebGL chargée à la demande uniquement (code splitting). */
const NeuralScene = dynamic(() => import("@/components/3d/NeuralScene"), {
  ssr: false,
  loading: () => <LightOrb />,
});

/** Hero immersif : scène 3D centrale + titre cinématique. */
export function Hero() {
  const heroRef = useRef(null);
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 0.84]);
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  useEffect(() => {
    if (reduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

      timeline
        .from(".hero-eyebrow", { autoAlpha: 0, y: 18, duration: 0.7 })
        .from(
          ".hero-line",
          {
            autoAlpha: 0,
            y: 46,
            filter: "blur(14px)",
            duration: 1.05,
            stagger: 0.16,
          },
          "-=0.45",
        )
        .from(".hero-sub", { autoAlpha: 0, y: 22, duration: 0.8 }, "-=0.65")
        .from(".hero-actions", { autoAlpha: 0, y: 18, duration: 0.7 }, "-=0.55")
        .from(".hero-status", { autoAlpha: 0, scale: 0.92, duration: 0.6 }, "-=0.5")
        .from(".hero-scroll", { autoAlpha: 0, duration: 0.6 }, "-=0.4");
    }, heroRef);

    return () => ctx.revert();
  }, [reduced]);

  const hasCv = Boolean(profile.links.cv);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-[100svh] overflow-hidden"
    >
      {/* Fonds */}
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_62%_48%,rgba(59,130,246,0.14),transparent_62%)]"
        aria-hidden="true"
      />

      {/* Scène 3D / orbite légère */}
      <motion.div
        className="absolute inset-y-0 right-[-18%] z-0 w-[95%] md:right-[-8%] md:w-[68%] lg:right-0 lg:w-[58%]"
        style={{ y: sceneY, scale: sceneScale, opacity: sceneOpacity }}
        aria-hidden="true"
      >
        {isMobile || reduced ? <LightOrb /> : <NeuralScene />}
      </motion.div>

      {/* Voile de lisibilité à gauche */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-full bg-gradient-to-r from-void via-void/85 to-transparent md:w-2/3"
        aria-hidden="true"
      />

      {/* Contenu */}
      <div className="container-x relative z-10 flex min-h-[100svh] w-full flex-col justify-center pb-28 pt-32">
        <div className="max-w-4xl">
          <div className="hero-eyebrow mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-cyan-glow/70" aria-hidden="true" />
            <span className="eyebrow">
              {profile.roles.join(" · ")}
            </span>
          </div>

          <p className="hero-line mb-3 font-display text-lg font-medium tracking-tight text-ink/90 md:text-2xl">
            {profile.name}
          </p>

          <h1 className="font-display text-[clamp(2.5rem,6.4vw,5rem)] font-semibold leading-[1.04] tracking-tight text-ink">
            <span className="hero-line block">
              Ingénierie de <span className="text-gradient">l&apos;intelligence.</span>
            </span>
            <span className="hero-line block text-gradient-accent">
              Déployer l&apos;avenir.
            </span>
          </h1>

          <p className="hero-sub mt-7 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            {profile.subtitle}
          </p>

          <div className="hero-actions mt-10 flex flex-wrap items-center gap-4">
            <GlowButton
              href="#projects"
              icon={<ArrowDown className="h-4 w-4" aria-hidden="true" />}
            >
              Explorer mes projets
            </GlowButton>
            <GlowButton
              href={hasCv ? profile.links.cv : "#contact"}
              download={hasCv}
              variant="secondary"
              icon={<Download className="h-4 w-4" aria-hidden="true" />}
            >
              {hasCv ? "Télécharger mon CV" : "Demander mon CV"}
            </GlowButton>
            {profile.links.github && (
              <GlowButton
                href={profile.links.github}
                external
                variant="secondary"
                icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
              >
                Voir GitHub
              </GlowButton>
            )}
          </div>

          <div className="hero-status mt-10 inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-full glass px-4 py-2.5">
            <span className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                {!reduced && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              </span>
              <span className="text-xs font-medium text-ink/90">
                {profile.availability.label}
              </span>
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden="true" />
            <span className="flex items-center gap-1.5 text-xs text-muted">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {profile.location}
            </span>
          </div>
        </div>
      </div>

      {/* Indicateur de défilement */}
      <div className="hero-scroll absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        <span className="font-mono text-[9px] tracking-[0.35em] text-muted uppercase">
          Défiler
        </span>
        <span className="h-10 w-px bg-gradient-to-b from-cyan-glow to-transparent" aria-hidden="true" />
      </div>
    </section>
  );
}

export default Hero;
