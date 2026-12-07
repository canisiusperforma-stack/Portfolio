import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, GitBranch, Globe2 } from "lucide-react";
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
    <GlowCard glowColor={project.accent} className="group h-full">
      <div className="relative flex h-full flex-col p-5 md:p-6">
        <Link
          href={`/projects/${project.slug}`}
          className="absolute inset-0 z-0 rounded-[var(--radius-card)]"
          aria-label={`Voir le projet ${project.name}`}
        />

        {/* Visuel du projet */}
        <div className="relative h-44 overflow-hidden rounded-xl border border-white/[0.06] bg-void/60">
          {project.image ? (
            <>
              <Image
                src={project.image}
                alt={`Aperçu du projet ${project.name}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `linear-gradient(to top, rgba(5,7,13,0.88) 0%, rgba(5,7,13,0.28) 45%, rgba(5,7,13,0.10) 100%), linear-gradient(135deg, ${project.accent}22 0%, transparent 55%)`,
                }}
                aria-hidden="true"
              />
            </>
          ) : (
            <>
              <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" aria-hidden="true" />
              <div className="relative z-10 h-full w-full p-3 transition-transform duration-500 group-hover:scale-[1.04]">
                <ProjectVisual type={project.visual} accent={project.accent} />
              </div>
            </>
          )}
          <span className="absolute right-3 top-3 z-10 rounded-full bg-black/35 px-2 py-1 font-mono text-[10px] text-ink/80 backdrop-blur-sm">
            {project.index}
          </span>
          <span
            className="absolute bottom-3 left-3 z-10 h-1.5 w-10 rounded-full"
            style={{ backgroundColor: project.accent }}
            aria-hidden="true"
          />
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

        <div className="relative z-10 mt-auto flex items-center justify-between gap-3 pt-6">
          <span className="inline-flex items-center gap-2 text-xs font-medium text-cyan-glow">
            Voir le projet
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
          <div className="flex items-center gap-2">
            {project.links?.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub — ${project.name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-muted transition-colors hover:border-cyan-glow/40 hover:text-ink"
              >
                <GitBranch className="h-3.5 w-3.5" />
              </a>
            )}
            {project.links?.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Démo — ${project.name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-muted transition-colors hover:border-cyan-glow/40 hover:text-ink"
              >
                <Globe2 className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </GlowCard>
  );
}

export default ProjectCard;
