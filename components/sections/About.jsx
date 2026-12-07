"use client";

import dynamic from "next/dynamic";
import { CheckCircle2, GraduationCap, Sparkles, Target } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { profile } from "@/data/profile";
import { experiences } from "@/data/experiences";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { SectionShell } from "@/components/ui/SectionShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Portrait } from "@/components/ui/Portrait";
import { Reveal } from "@/components/animations/Reveal";
import { Tag } from "@/components/ui/Tag";
import { useIsMobile } from "@/hooks/useMediaQuery";

const NeuralNetworkMini = dynamic(
  () => import("@/components/3d/NeuralNetworkMini"),
  {
    ssr: false,
    loading: () => <div className="h-full w-full animate-pulse rounded-full bg-electric/5" />,
  },
);

export function About() {
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  const academic = experiences.filter(
    (item) => item.visible && item.type === "education",
  );

  const stats = [
    { value: `${projects.length}`, label: "Projets présentés" },
    { value: `${skillCategories.reduce((acc, c) => acc + (c.technologies?.length || 0), 0)}+`, label: "Technologies maîtrisées" },
    { value: `${skillCategories.length}`, label: "Domaines d'expertise" },
    { value: "FR / EN", label: "Langues de travail" },
  ];

  return (
    <SectionShell id="about" grid>
      <SectionHeading
        eyebrow="Qui suis-je"
        title={profile.about.heading}
        description={profile.about.body}
      />

      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <Reveal direction="left" className="mx-auto w-full max-w-sm lg:mx-0">
          <Portrait
            src={profile.portrait || undefined}
            name={profile.name}
            initials={profile.initials}
            location={profile.location}
          />
        </Reveal>

        <div className="space-y-8">
          <Reveal delay={0.05}>
            <div>
              <div className="mb-5 flex items-center gap-3">
                <Target className="h-5 w-5 text-cyan-glow" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-ink">
                  Objectifs professionnels
                </h3>
              </div>
              <ul className="space-y-3">
                {profile.about.objectives.map((objective) => (
                  <li key={objective} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
                    {objective}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div>
              <div className="mb-5 flex items-center gap-3">
                <Sparkles className="h-5 w-5 text-violet-glow" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-ink">
                  Domaines d&apos;intérêt
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.about.interests.map((interest) => (
                  <Tag key={interest} className="!text-xs">
                    {interest}
                  </Tag>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="glass rounded-2xl p-5">
              <div className="mb-3 flex items-center gap-3">
                <GraduationCap className="h-5 w-5 text-electric" aria-hidden="true" />
                <h3 className="font-display text-sm font-semibold text-ink">
                  Parcours académique
                </h3>
              </div>
              {academic.length > 0 ? (
                <ul className="space-y-2">
                  {academic.map((item) => (
                    <li key={item.id} className="text-sm text-muted">
                      <span className="text-ink">{item.title}</span>
                      {item.organization ? ` — ${item.organization}` : ""}
                      <span className="block font-mono text-xs text-muted/60">{item.period}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted/70">
                  Informations à renseigner dans <code className="font-mono text-xs text-cyan-glow">data/experiences.js</code>.
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Réseau neuronal subtil */}
      <Reveal className="mt-16" delay={0.05}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-5 text-center">
              <p className="font-display text-2xl font-semibold text-gradient-accent">{stat.value}</p>
              <p className="mt-1 text-xs text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-8" delay={0.1}>
        <div className="glass relative h-64 overflow-hidden rounded-[var(--radius-card)] md:h-80">
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" aria-hidden="true" />
          <div className="absolute inset-0">
            {!isMobile && <NeuralNetworkMini reduced={Boolean(reduced)} />}
          </div>
          <div className="pointer-events-none absolute inset-0 flex items-end justify-between gap-6 p-6 md:p-8">
            <div>
              <p className="eyebrow">Réseau de neurones</p>
              <p className="mt-2 max-w-md text-sm text-muted">
                Une représentation abstraite des connexions qui transforment la donnée en décision.
              </p>
            </div>
            <span className="hidden font-mono text-[10px] tracking-widest text-muted/50 md:block">
              {profile.languages.primary} / {profile.languages.secondary}
            </span>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}

export default About;
