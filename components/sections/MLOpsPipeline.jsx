"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Boxes,
  ChartNoAxesCombined,
  Cpu,
  Database,
  FlaskConical,
  Play,
  Rocket,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { pipelineSteps } from "@/data/projects";
import { SectionShell } from "@/components/ui/SectionShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { GlowButton } from "@/components/ui/GlowButton";

const STEP_ICONS = {
  Database,
  ShieldCheck,
  SlidersHorizontal,
  Cpu,
  FlaskConical,
  ChartNoAxesCombined,
  Boxes,
  Rocket,
  Activity,
};

/** Courbe de perte décroissante, générée de façon déterministe. */
function lossPoints() {
  const values = Array.from({ length: 24 }, (_, index) => {
    const decay = 2.4 * Math.exp(-index / 5.5);
    const noise = Math.sin(index * 2.3) * 0.07;
    return Math.max(0.12, decay + noise);
  });
  return values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 280;
      const y = 96 - (value / 2.6) * 84;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

export function MLOpsPipeline() {
  const reduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState(pipelineSteps[0].id);
  const [simulation, setSimulation] = useState({ running: false, step: 0, done: false });

  const selected = pipelineSteps.find((step) => step.id === selectedId) ?? pipelineSteps[0];
  const SelectedIcon = STEP_ICONS[selected.icon] ?? Database;
  const points = useMemo(() => lossPoints(), []);

  useEffect(() => {
    if (!simulation.running) return;

    if (simulation.step >= pipelineSteps.length) {
      const timeout = window.setTimeout(
        () => setSimulation({ running: false, step: pipelineSteps.length, done: true }),
        400,
      );
      return () => window.clearTimeout(timeout);
    }

    const timeout = window.setTimeout(() => {
      setSimulation((current) => ({ ...current, step: current.step + 1 }));
    }, reduced ? 120 : 900);

    return () => window.clearTimeout(timeout);
  }, [simulation.running, simulation.step, reduced]);

  const start = () => setSimulation({ running: true, step: 0, done: false });
  const reset = () => setSimulation({ running: false, step: 0, done: false });

  return (
    <SectionShell id="pipeline" grid>
      <SectionHeading
        eyebrow="Pipeline MLOps"
        title="De la donnée brute à l'intelligence en production"
        description="Neuf étapes, un flux continu. Cliquez sur une étape pour comprendre son rôle, ou lancez la simulation pour visualiser le cycle de vie complet d'un modèle."
      />

      {/* Rail du pipeline */}
      <div className="glass mt-12 overflow-hidden rounded-[var(--radius-card)] p-5 md:p-7">
        <div className="mb-5 flex items-center justify-between">
          <p className="eyebrow">Pipeline interactif</p>
          <span className="font-mono text-[10px] text-muted/60">
            {pipelineSteps.length} étapes
          </span>
        </div>

        <div className="flex flex-col gap-0 overflow-x-auto pb-3 md:flex-row md:items-stretch">
          {pipelineSteps.map((step, index) => {
            const Icon = STEP_ICONS[step.icon] ?? Database;
            const active = step.id === selectedId;
            const simulated = simulation.running && index < simulation.step;

            return (
              <Fragment key={step.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(step.id)}
                  aria-pressed={active}
                  className={`group flex w-full shrink-0 flex-col items-center gap-2 rounded-2xl border px-3 py-4 text-center transition-all duration-300 md:w-[9.5rem] ${
                    active
                      ? "border-cyan-glow/40 bg-cyan-glow/[0.08] shadow-[0_0_30px_-16px_rgba(0,229,255,0.7)]"
                      : "border-white/[0.06] bg-white/[0.02] hover:border-white/20"
                  } ${simulated ? "ring-1 ring-emerald-400/40" : ""}`}
                >
                  <span
                    className={`grid h-10 w-10 place-items-center rounded-xl border transition-colors ${
                      active || simulated
                        ? "border-cyan-glow/40 bg-cyan-glow/10 text-cyan-glow"
                        : "border-white/10 bg-white/[0.04] text-muted group-hover:text-ink"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[9px] text-muted/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[11px] font-medium leading-tight text-ink/90">{step.name}</span>
                </button>

                {index < pipelineSteps.length - 1 && (
                  <div className="relative flex h-8 w-full shrink-0 items-center justify-center md:h-auto md:w-8">
                    <div className="h-full w-px bg-gradient-to-b from-electric/40 to-cyan-glow/30 md:h-px md:w-full md:bg-gradient-to-r" />
                    {!reduced && (
                      <span className="pipeline-packet absolute h-1.5 w-1.5 rounded-full bg-cyan-glow shadow-[0_0_10px_#00E5FF] md:top-1/2 md:-mt-[3px]" />
                    )}
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>
      </div>

      {/* Détails de l'étape + simulation */}
      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="glass-strong rounded-[var(--radius-card)] p-6 md:p-7"
          >
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-electric/10 text-electric">
                <SelectedIcon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="eyebrow">{selected.label}</p>
                <h3 className="mt-1 font-display text-xl font-semibold text-ink">{selected.name}</h3>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              {[
                { label: "Objectif", value: selected.objective },
                { label: "Fonctionnement", value: selected.how },
                { label: "Exemple concret", value: selected.example },
                { label: "Résultat attendu", value: selected.outcome },
              ].map((item) => (
                <div key={item.label}>
                  <p className="mb-1.5 font-mono text-[10px] tracking-widest text-cyan-glow/80 uppercase">
                    {item.label}
                  </p>
                  <p className="text-sm leading-relaxed text-muted">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-white/[0.06] pt-5">
              <p className="mb-3 font-mono text-[10px] tracking-widest text-muted/70 uppercase">
                Outils utilisés
              </p>
              <div className="flex flex-wrap gap-2">
                {selected.tools.map((tool) => (
                  <Tag key={tool} color="#00E5FF" dot={false}>
                    {tool}
                  </Tag>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Simulation pédagogique */}
        <div className="glass relative flex flex-col rounded-[var(--radius-card)] p-6 md:p-7">
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-violet-glow" aria-hidden="true" />
            <h3 className="font-display text-lg font-semibold text-ink">Simulation interactive</h3>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted/70">
            Simulation pédagogique du cycle de vie — aucune donnée ou métrique de production réelle.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {!simulation.done ? (
              <GlowButton
                onClick={start}
                disabled={simulation.running}
                icon={<Play className="h-4 w-4" aria-hidden="true" />}
              >
                {simulation.running ? "Simulation en cours…" : "Lancer la simulation"}
              </GlowButton>
            ) : (
              <GlowButton
                onClick={reset}
                variant="secondary"
                icon={<RotateCcw className="h-4 w-4" aria-hidden="true" />}
              >
                Relancer
              </GlowButton>
            )}
          </div>

          {/* Progression */}
          <div className="mt-7">
            <div className="mb-2 flex justify-between font-mono text-[10px] text-muted">
              <span>ÉTAPES</span>
              <span>{simulation.step} / {pipelineSteps.length}</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-electric via-cyan-glow to-violet-glow"
                animate={{ width: `${(simulation.step / pipelineSteps.length) * 100}%` }}
                transition={{ duration: 0.45 }}
              />
            </div>
            <p className="mt-3 min-h-[1.25rem] text-sm text-ink/90">
              {simulation.done
                ? "Modèle « déployé » — simulation terminée."
                : simulation.running
                  ? pipelineSteps[Math.min(simulation.step, pipelineSteps.length - 1)].name
                  : "En attente du lancement."}
            </p>
          </div>

          {/* Courbe de perte simulée */}
          <div className="mt-6 rounded-xl border border-white/[0.06] bg-void/40 p-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-widest text-muted/70 uppercase">
                Courbe de perte (simulée)
              </span>
              <span className="font-mono text-[10px] text-cyan-glow/80">loss</span>
            </div>
            <svg viewBox="0 0 280 100" className="h-24 w-full" role="img" aria-label="Courbe de perte décroissante simulée">
              <defs>
                <linearGradient id="lossStroke" x1="0" x2="1">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#00E5FF" />
                </linearGradient>
              </defs>
              {[25, 50, 75].map((y) => (
                <line key={y} x1="0" y1={y} x2="280" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
              ))}
              <motion.polyline
                points={points}
                fill="none"
                stroke="url(#lossStroke)"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{
                  pathLength: simulation.step > 3 ? 1 : 0.15,
                  opacity: simulation.step > 3 ? 1 : 0.4,
                }}
                transition={{ duration: 0.9 }}
              />
            </svg>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

export default MLOpsPipeline;
