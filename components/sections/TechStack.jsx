"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import {
  Boxes,
  BrainCircuit,
  CloudCog,
  Code2,
  MousePointer2,
  Server,
  Workflow,
} from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { skillCategories, SKILL_STATUS } from "@/data/skills";
import { SectionShell } from "@/components/ui/SectionShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { Reveal } from "@/components/animations/Reveal";
import { useIsMobile } from "@/hooks/useMediaQuery";

const TechUniverse = dynamic(() => import("@/components/3d/TechUniverse"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-full bg-electric/5" />,
});

const ICONS = {
  programming: Code2,
  "machine-learning": BrainCircuit,
  mlops: Workflow,
  devops: Boxes,
  cloud: CloudCog,
  backend: Server,
};

export function TechStack() {
  const [selectedId, setSelectedId] = useState(skillCategories[0].id);
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();

  const selected = skillCategories.find((item) => item.id === selectedId) ?? skillCategories[0];
  const Icon = ICONS[selected.id] ?? Code2;

  return (
    <SectionShell id="skills" grid>
      <SectionHeading
        eyebrow="Technologies"
        title="Mon univers technologique"
        description="Chaque catégorie est une planète. Sélectionnez-la pour explorer les technologies qui la composent et leur statut, entièrement configurable."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
        {/* Univers 3D / version légère */}
        <div className="glass relative h-[380px] overflow-hidden rounded-[var(--radius-card)] md:h-[440px]">
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

          {isMobile ? (
            <div className="relative z-10 grid h-full grid-cols-2 content-center gap-3 p-5">
              {skillCategories.map((category) => {
                const MobileIcon = ICONS[category.id] ?? Code2;
                const active = category.id === selectedId;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setSelectedId(category.id)}
                    aria-pressed={active}
                    className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition-all ${
                      active
                        ? "border-white/25 bg-white/[0.08]"
                        : "border-white/10 bg-white/[0.03]"
                    }`}
                  >
                    <span
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: category.color, boxShadow: `0 0 12px ${category.color}` }}
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-medium text-ink">{category.name}</span>
                      <span className="block text-[10px] text-muted">{category.technologies.length} technologies</span>
                    </span>
                    <MobileIcon className="ml-auto h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          ) : (
            <TechUniverse
              categories={skillCategories}
              selectedId={selectedId}
              onSelect={setSelectedId}
              reduced={Boolean(reduced)}
            />
          )}

          {!isMobile && (
            <div className="pointer-events-none absolute bottom-4 left-5 flex items-center gap-2 text-[11px] text-muted/70">
              <MousePointer2 className="h-3.5 w-3.5" aria-hidden="true" />
              Cliquez sur une planète pour l&apos;explorer
            </div>
          )}
        </div>

        {/* Panneau de détails */}
        <Reveal className="h-full">
          <motion.aside
            key={selected.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="glass-strong flex h-full min-h-[380px] flex-col rounded-[var(--radius-card)] p-6 md:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10"
                  style={{ color: selected.color, backgroundColor: `${selected.color}12` }}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="eyebrow mt-5">{selected.label}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-ink">{selected.name}</h3>
              </div>
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: selected.color, boxShadow: `0 0 14px ${selected.color}` }}
                aria-hidden="true"
              />
            </div>

            <p className="mt-3 text-sm leading-relaxed text-muted">{selected.description}</p>

            <div className="mt-6 flex-1">
              <p className="mb-3 font-mono text-[10px] tracking-widest text-muted/70 uppercase">
                Technologies
              </p>
              <ul className="space-y-2">
                {selected.technologies.map((tech) => {
                  const status = SKILL_STATUS[tech.status] ?? SKILL_STATUS.learned;
                  return (
                    <li
                      key={tech.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3.5 py-2.5"
                    >
                      <span className="text-sm text-ink/90">{tech.name}</span>
                      <span className="flex items-center gap-2">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: status.color, boxShadow: `0 0 8px ${status.color}` }}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[10px] text-muted">{status.label}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <p className="mt-6 border-t border-white/[0.06] pt-4 text-[11px] leading-relaxed text-muted/60">
              Statuts indicatifs et modifiables dans{" "}
              <code className="font-mono text-cyan-glow/80">data/skills.js</code>. Aucun niveau
              de maîtrise artificiel n&apos;est affiché.
            </p>
          </motion.aside>
        </Reveal>
      </div>

      {/* Sélecteur accessible au clavier */}
      <div className="mt-6 hidden flex-wrap gap-2 md:flex" role="group" aria-label="Choisir une catégorie technologique">
        {skillCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setSelectedId(category.id)}
            aria-pressed={category.id === selectedId}
            className={`rounded-full border px-4 py-2 text-xs transition-all duration-300 ${
              category.id === selectedId
                ? "border-cyan-glow/40 bg-cyan-glow/10 text-ink"
                : "border-white/10 text-muted hover:border-white/25 hover:text-ink"
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>
    </SectionShell>
  );
}
