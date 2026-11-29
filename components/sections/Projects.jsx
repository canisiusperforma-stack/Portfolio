"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { SectionShell } from "@/components/ui/SectionShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";

const FILTERS = ["Tous", ...Array.from(new Set(projects.map((project) => project.category)))];

export function Projects({ limit }) {
  const [filter, setFilter] = useState("Tous");

  const visible = projects
    .filter((project) => filter === "Tous" || project.category === filter)
    .slice(0, limit);

  return (
    <SectionShell id="projects" grid>
      <SectionHeading
        eyebrow="Travaux sélectionnés"
        title="Projets qui mettent l'intelligence en production"
        description="Plateformes d'analyse, systèmes intelligents et pipelines industrialisés. Chaque projet précise son statut réel : en cours, planifié ou réalisé."
      />

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filtrer les projets">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
            className={`rounded-full border px-4 py-2 text-xs transition-all duration-300 ${
              filter === item
                ? "border-cyan-glow/40 bg-cyan-glow/10 text-ink"
                : "border-white/10 text-muted hover:border-white/25 hover:text-ink"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-2"
      >
        {visible.map((project, index) => (
          <motion.div
            key={project.slug}
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>

      <p className="mt-8 text-xs text-muted/60">
        Les résultats chiffrés ne sont affichés que lorsqu&apos;ils ont été réellement mesurés.
      </p>
    </SectionShell>
  );
}

export default Projects;
