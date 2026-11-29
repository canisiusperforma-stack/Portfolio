"use client";

import { usePathname } from "next/navigation";
import { ArrowUp, Code2 } from "lucide-react";
import { profile } from "@/data/profile";
import { FOOTER_LINKS } from "@/lib/constants";

const PARTICLES = Array.from({ length: 14 }, (_, index) => ({
  left: `${(index * 37) % 100}%`,
  delay: `${(index % 7) * 1.1}s`,
  duration: `${6 + (index % 5)}s`,
  size: index % 3 === 0 ? 3 : 2,
}));

export function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();
  const hrefFor = (href) => (href.startsWith("#") && pathname !== "/" ? `/${href}` : href);

  const socials = [
    { label: "GitHub", href: profile.links.github },
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: "E-mail", href: profile.links.email ? `mailto:${profile.links.email}` : "" },
  ].filter((item) => item.href);

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-surface/40">
      {/* Particules discrètes */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {PARTICLES.map((particle, index) => (
          <span
            key={index}
            className="footer-particle absolute bottom-0 rounded-full bg-cyan-glow/40"
            style={{
              left: particle.left,
              width: particle.size,
              height: particle.size,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      <div className="container-x relative py-12 md:py-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <a href={hrefFor("#home")} className="inline-flex items-center gap-3" aria-label="Retour à l'accueil">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-electric via-cyan-glow to-violet-glow p-px">
                <span className="grid h-full w-full place-items-center rounded-[10px] bg-void">
                  <span className="font-display text-[10px] font-bold text-ink">{profile.initials}</span>
                </span>
              </span>
              <span>
                <span className="block font-display text-sm font-semibold text-ink">{profile.lastName}</span>
                <span className="block font-mono text-[10px] text-muted">{profile.firstName}</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-muted">
              Ingénierie de l&apos;intelligence. Déployer l&apos;avenir.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="eyebrow mb-4">Navigation</p>
              <ul className="space-y-2.5">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={hrefFor(link.href)} className="text-sm text-muted transition-colors hover:text-ink">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">Liens</p>
              <ul className="space-y-2.5">
                {socials.length > 0 ? (
                  socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target={social.href.startsWith("http") ? "_blank" : undefined}
                        rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="text-sm text-muted transition-colors hover:text-ink"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))
                ) : (
                  <li className="text-sm text-muted/60">À renseigner</li>
                )}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-4">Localisation</p>
              <p className="text-sm text-muted">{profile.location}</p>
              <p className="mt-2 flex items-center gap-1.5 font-mono text-[10px] text-muted/60">
                <Code2 className="h-3 w-3" aria-hidden="true" />
                MLOps · ML · IA
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row">
          <p className="font-mono text-[10px] text-muted/60">
            © {year} {profile.name}. Tous droits réservés.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs text-muted transition-colors hover:border-cyan-glow/40 hover:text-ink"
            aria-label="Retour en haut de la page"
          >
            Retour en haut
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
