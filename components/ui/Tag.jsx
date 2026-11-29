import { cn } from "@/lib/utils";
import { SKILL_STATUS } from "@/data/skills";

/** Pastille de technologie avec statut configurable. */
export function Tag({ children, status = "learned", color, className, dot = true }) {
  const statusInfo = SKILL_STATUS[status] ?? SKILL_STATUS.learned;
  const accent = color ?? statusInfo.color;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5",
        "font-mono text-xs tracking-wide text-muted",
        className,
      )}
    >
      {dot && (
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: accent, boxShadow: `0 0 8px ${accent}` }}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}

export default Tag;
