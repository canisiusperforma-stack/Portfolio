import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECT_STATUS } from "@/data/projects";
import { GlowCard } from "@/components/ui/GlowCard";
import { Tag } from "@/components/ui/Tag";
import { ProjectVisual } from "./ProjectVisual";

export function StatusBadge({ status }) {
  const info = PROJECT_STATUS[status] ?? PROJECT_STATUS.planned;
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] tracking-wide"
      style={{ borderColor: `${info.color}40`, color: info.color, backgroundColor: `${info.color}0D` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: info.color }} aria-hidden="true" />
      {info.label}
    </span>
  );
}

export function ProjectCard({ project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block h-full" aria-label={`Voir le projet ${project.name}`}>
      <GlowCard glowColor={project.accent} className="h-full">
        <div className="flex h-full flex-col p-5 md:p-6">
          {/* Visualisation technique */}
          <div className="relative h-40 overflow-hidden rounded-xl border border-white/[0.06] bg-void/60 p-3">
            <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" aria-hidden="true" />
            <div className="relative z-10 h-full w-full transition-transform duration-500 group-hover:scale-[1.04]">
              <ProjectVisual type={project.visual} accent={project.accent} />
            </div>
            <span className="absolute right-3 top-3 font-mono text-[10px] text-muted/60">
              {project.index}
            </span>
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <span className="eyebrow">{project.category}</span>
            <StatusBadge status={project.status} />
          </div>

          <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-cyan-glow">
            {project.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.tagline}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.slice(0, 5).map((tech) => (
              <Tag key={tech} color={project.accent} dot={false} className="!py-1 !text-[10px]">
                {tech}
              </Tag>
            ))}
            {project.technologies.length > 5 && (
              <span className="self-center font-mono text-[10px] text-muted">
                +{project.technologies.length - 5}
              </span>
            )}
          </div>

          <div className="mt-auto flex items-center gap-2 pt-6 text-xs font-medium text-cyan-glow">
            Voir le projet
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </div>
        </div>
      </GlowCard>
    </Link>
  );
}

export default ProjectCard;
