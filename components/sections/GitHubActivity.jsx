"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Code2, GitBranch, Star } from "lucide-react";
import Link from "next/link";
import { githubRepositories, projects } from "@/data/projects";
import { SectionShell } from "@/components/ui/SectionShell";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { Tag } from "@/components/ui/Tag";

const USERNAME = process.env.NEXT_PUBLIC_GITHUB_USERNAME;

export function GitHubActivity() {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState(USERNAME ? "loading" : "idle");

  useEffect(() => {
    if (!USERNAME) return;
    let cancelled = false;

    const load = async () => {
      setStatus("loading");
      try {
        const response = await fetch(
          `https://api.github.com/users/${encodeURIComponent(USERNAME)}/repos?sort=updated&per_page=6`,
          { headers: { Accept: "application/vnd.github+json" } },
        );
        if (!response.ok) throw new Error("GitHub API indisponible");
        const data = await response.json();
        if (!cancelled) {
          setRepos(data);
          setStatus("success");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const languages = Array.from(
    new Set(repos.map((repo) => repo.language).filter(Boolean)),
  );

  const useLive = status === "success" && repos.length > 0;

  return (
    <SectionShell id="github" grid>
      <SectionHeading
        eyebrow="Activité GitHub"
        title="Empreinte open source"
        description="Dépôts, langages et activité récente. Les données sont récupérées depuis l'API GitHub uniquement lorsqu'un identifiant est configuré."
      />

      <div className="mt-8 flex flex-wrap items-center gap-3">
        {USERNAME ? (
          <a
            href={`https://github.com/${USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm text-ink transition-colors hover:border-cyan-glow/40"
          >
            <GitBranch className="h-4 w-4" aria-hidden="true" />
            @{USERNAME}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : (
          <span className="text-xs text-muted/70">
            Identifiant GitHub non configuré — aperçu statique affiché.
          </span>
        )}
        {useLive && (
          <span className="text-xs text-emerald-300/70">Données GitHub en direct</span>
        )}
        {status === "error" && (
          <span className="text-xs text-amber-300/70">
            API indisponible — affichage de l&apos;aperçu statique.
          </span>
        )}
      </div>

      {languages.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {languages.map((language) => (
            <Tag key={language} color="#00E5FF" dot={false}>
              {language}
            </Tag>
          ))}
        </div>
      )}

      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {useLive
          ? repos.map((repo, index) => (
              <Reveal key={repo.id} delay={index * 0.05}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass group block h-full rounded-[var(--radius-card)] p-5 transition-colors hover:border-cyan-glow/30"
                >
                  <div className="flex items-center justify-between">
                    <Code2 className="h-5 w-5 text-cyan-glow" aria-hidden="true" />
                    <span className="flex items-center gap-1 font-mono text-[10px] text-muted">
                      <Star className="h-3 w-3" aria-hidden="true" />
                      {repo.stargazers_count}
                    </span>
                  </div>
                  <h3 className="mt-4 truncate font-display text-base font-semibold text-ink group-hover:text-cyan-glow">
                    {repo.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">
                    {repo.description || "Aucune description fournie."}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-mono text-[10px] text-muted/70">{repo.language || "—"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted group-hover:text-cyan-glow" aria-hidden="true" />
                  </div>
                </a>
              </Reveal>
            ))
          : projects.slice(0, 6).map((project, index) => (
              <Reveal key={project.slug} delay={index * 0.05}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="glass group block h-full rounded-[var(--radius-card)] p-5 transition-colors hover:border-cyan-glow/30"
                >
                  <div className="flex items-center justify-between">
                    <Code2 className="h-5 w-5" style={{ color: project.accent }} aria-hidden="true" />
                    <span className="font-mono text-[10px] text-muted/60">APERÇU STATIQUE</span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold leading-snug text-ink group-hover:text-cyan-glow">
                    {project.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">{project.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <Tag key={tech} color={project.accent} dot={false} className="!py-0.5 !text-[9px]">
                        {tech}
                      </Tag>
                    ))}
                  </div>
                </Link>
              </Reveal>
            ))}
      </div>

      {status === "loading" && (
        <p className="mt-6 text-xs text-muted/60">Chargement des dépôts GitHub…</p>
      )}

      {/* Dépôts GitHub associés aux réalisations */}
      <div className="mt-10">
        <h3 className="font-display text-base font-semibold text-ink">Dépôts de mes réalisations</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {githubRepositories.map((repo) => (
            <li key={repo.url}>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs text-ink transition-colors hover:border-cyan-glow/40"
              >
                <GitBranch className="h-3.5 w-3.5 text-cyan-glow" aria-hidden="true" />
                {repo.name}
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}

export default GitHubActivity;
