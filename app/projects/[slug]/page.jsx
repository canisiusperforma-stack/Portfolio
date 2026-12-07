import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  CircleDashed,
  GitBranch,
  Globe2,
} from "lucide-react";
import { projects, PROJECT_STATUS } from "@/data/projects";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { StatusBadge } from "@/components/projects/ProjectCard";
import { ProjectVisual } from "@/components/projects/ProjectVisual";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/animations/Reveal";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Projet introuvable" };

  return {
    title: project.name,
    description: project.description,
    openGraph: {
      title: `${project.name} — MAMIZARA Henri Canisius`,
      description: project.tagline,
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const status = PROJECT_STATUS[project.status] ?? PROJECT_STATUS.planned;

  return (
    <>
      <CustomCursor />
      <Navbar />

      <main id="main-content" className="relative overflow-hidden pt-28">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full blur-[130px] opacity-20"
          style={{ backgroundColor: project.accent }}
          aria-hidden="true"
        />

        <article className="container-x relative pb-24">
          {/* Retour */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Retour aux projets
          </Link>

          {/* En-tête */}
          <header className="mt-10 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow">{project.category}</span>
              <span className="h-3 w-px bg-white/15" aria-hidden="true" />
              <StatusBadge status={project.status} />
            </div>
            <h1 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-ink md:text-5xl">
              {project.name}
            </h1>
            <p className="mt-4 text-lg text-gradient-accent">{project.tagline}</p>
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted md:text-lg">
              {project.description}
            </p>
            {project.academicTitle && (
              <p className="mt-4 max-w-3xl border-l-2 border-cyan-glow/40 pl-4 font-mono text-xs leading-relaxed text-muted/70">
                Intitulé du mémoire : {project.academicTitle}
                {project.organization ? ` — ${project.organization}` : ""}
              </p>
            )}
          </header>

          {/* Visuel du projet */}
          <Reveal className="mt-12">
            <div className="glass relative h-64 overflow-hidden rounded-[var(--radius-card)] md:h-[26rem]">
              {project.image ? (
                <>
                  <Image
                    src={project.image}
                    alt={`Illustration du projet ${project.name}`}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 1200px"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `linear-gradient(to top, rgba(5,7,13,0.92) 0%, rgba(5,7,13,0.35) 40%, rgba(5,7,13,0.15) 100%), linear-gradient(135deg, ${project.accent}30 0%, transparent 55%)`,
                    }}
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-0 left-0 right-0 z-10 p-6 md:p-8">
                    <p className="font-mono text-[11px] tracking-widest uppercase" style={{ color: project.accent }}>
                      {project.category}
                    </p>
                    <p className="mt-2 max-w-2xl font-display text-xl font-semibold text-ink md:text-2xl">
                      {project.tagline}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" aria-hidden="true" />
                  <div className="relative z-10 h-full w-full p-6 md:p-10">
                    <ProjectVisual type={project.visual} accent={project.accent} />
                  </div>
                </>
              )}
            </div>
          </Reveal>

          {/* Problématique / Solution */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              { label: "Problématique", value: project.problem, tone: "#8B5CF6" },
              { label: "Solution", value: project.solution, tone: "#00E5FF" },
            ].map((block) => (
              <Reveal key={block.label}>
                <div className="glass h-full rounded-[var(--radius-card)] p-6 md:p-7">
                  <p className="eyebrow" style={{ color: block.tone }}>{block.label}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{block.value}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Architecture + fonctionnalités */}
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">Architecture technique</h2>
              <p className="mt-2 text-sm text-muted">Les couches qui composent le système.</p>
              <div className="mt-7">
                <ArchitectureDiagram layers={project.architecture} accent={project.accent} />
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">Fonctionnalités</h2>
              <p className="mt-2 text-sm text-muted">Ce que le système permet de faire.</p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] p-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: project.accent }} aria-hidden="true" />
                    <span className="text-sm leading-snug text-ink/85">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Technologies */}
          <div className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-ink">Stack utilisée</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Tag key={tech} color={project.accent}>
                  {tech}
                </Tag>
              ))}
            </div>
          </div>

          {/* Résultats */}
          <div className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-ink">Résultats</h2>
            {project.results.length > 0 ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {project.results.map((result) => (
                  <div key={result.label} className="glass rounded-2xl p-5">
                    <p className="font-display text-2xl font-semibold text-gradient-accent">{result.value}</p>
                    <p className="mt-1 text-xs text-muted">{result.label}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 flex items-start gap-2 text-sm text-muted/70">
                <CircleDashed className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                Aucun résultat chiffré publié : les métriques seront ajoutées lorsqu&apos;elles auront été réellement mesurées.
              </p>
            )}
          </div>

          {/* Statut & liens */}
          <div className="mt-12 flex flex-col gap-4 rounded-[var(--radius-card)] border border-white/[0.07] bg-white/[0.02] p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-mono text-[10px] tracking-widest text-muted/70 uppercase">Statut</p>
              <p className="mt-1 text-sm" style={{ color: status.color }}>
                {status.label}
                {project.note ? ` — ${project.note}` : ""}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm text-ink transition-colors hover:border-cyan-glow/40"
                >
                  <GitBranch className="h-4 w-4" aria-hidden="true" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm text-ink transition-colors hover:border-cyan-glow/40"
                >
                  <Globe2 className="h-4 w-4" aria-hidden="true" />
                  Démonstration
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {!project.links.github && !project.links.demo && (
                <span className="text-xs text-muted/60">
                  Liens à renseigner dans <code className="font-mono text-cyan-glow/80">data/projects.js</code>
                </span>
              )}
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
