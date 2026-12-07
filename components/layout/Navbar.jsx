"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, GitBranch, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/lib/constants";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { profile } from "@/data/profile";
import { GlowButton } from "@/components/ui/GlowButton";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const NAV_IDS = NAV_ITEMS.map((item) => item.id);

/** Navigation flottante et transparente, devenant vitrée au défilement. */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const activeId = useActiveSection(NAV_IDS);
  const progress = useScrollProgress();

  // Sur une sous-page, les ancres doivent pointer vers la page d'accueil.
  const hrefFor = (href) =>
    href.startsWith("#") && pathname !== "/" ? `/${href}` : href;

  useLockBodyScroll(open);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 pt-4 md:pt-6">
      <div className="container-x">
        <nav
          aria-label="Navigation principale"
          className={cn(
            "relative flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 md:px-6",
            scrolled
              ? "glass-strong shadow-[0_20px_60px_-30px_rgba(0,0,0,0.9)]"
              : "border border-transparent bg-transparent",
          )}
        >
          {/* Logo / identité */}
          <a
            href={hrefFor("#home")}
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3"
            aria-label={`${profile.name} — retour à l'accueil`}
          >
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-electric via-cyan-glow to-violet-glow p-px">
              <span className="grid h-full w-full place-items-center rounded-[10px] bg-void">
                <span className="font-display text-[10px] font-bold tracking-tight text-ink">
                  {profile.initials}
                </span>
              </span>
            </span>
            <span className="hidden sm:block">
              <span className="block font-display text-sm font-semibold tracking-tight text-ink">
                {profile.lastName}
              </span>
              <span className="block font-mono text-[10px] tracking-wide text-muted">
                {profile.firstName}
              </span>
            </span>
          </a>

          {/* Menu desktop */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={hrefFor(item.href)}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-300",
                    active ? "text-ink" : "text-muted hover:text-ink",
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-cyan-glow to-transparent"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {profile.links.github && (
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hidden h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-muted transition-colors hover:border-cyan-glow/40 hover:text-ink sm:grid"
              >
                <GitBranch className="h-4 w-4" />
              </a>
            )}
            {profile.availability.open && (
              <span className="hidden items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 xl:inline-flex">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <span className="text-[11px] font-medium text-emerald-200/80">
                  Disponible
                </span>
              </span>
            )}

            <div className="hidden lg:block">
              <GlowButton href={hrefFor("#contact")} variant="secondary" icon={ArrowUpRight} className="!px-5 !py-2.5">
                Me contacter
              </GlowButton>
            </div>

            {/* Bascule mobile */}
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-ink transition-colors hover:border-cyan-glow/40 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Barre de progression */}
        <div className="mt-2 h-px w-full overflow-hidden bg-white/[0.04]" aria-hidden="true">
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-electric via-cyan-glow to-violet-glow"
            style={{ scaleX: progress }}
          />
        </div>

        {/* Menu mobile */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -12, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -12, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden lg:hidden"
            >
              <div className="glass-strong mt-2 rounded-2xl p-3">
                {NAV_ITEMS.map((item, index) => {
                  const active = activeId === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={hrefFor(item.href)}
                      onClick={() => setOpen(false)}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                      className={cn(
                        "flex items-center justify-between rounded-xl px-4 py-3 text-sm transition-colors",
                        active
                          ? "bg-cyan-glow/10 text-ink"
                          : "text-muted hover:bg-white/[0.04] hover:text-ink",
                      )}
                    >
                      {item.label}
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

export default Navbar;
