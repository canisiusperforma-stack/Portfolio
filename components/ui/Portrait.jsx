import Image from "next/image";
import { cn } from "@/lib/utils";
import { MapPin } from "lucide-react";

/**
 * Portrait professionnel. Tant qu'aucune image n'est configurée,
 * un monogramme élégant est affiché (jamais de photo générique).
 */
export function Portrait({ src, name, initials, location, className }) {
  return (
    <figure className={cn("glass relative overflow-hidden rounded-[var(--radius-card)]", className)}>
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        {src ? (
          <Image
            src={src}
            alt={`Portrait professionnel de ${name}`}
            fill
            sizes="(max-width: 1024px) 100vw, 420px"
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_35%,rgba(59,130,246,0.22),transparent_60%)]">
            <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
            <div className="relative grid h-32 w-32 place-items-center rounded-3xl border border-white/10 bg-gradient-to-br from-electric/25 via-cyan-glow/10 to-violet-glow/25 shadow-[0_0_60px_-20px_rgba(0,229,255,0.6)]">
              <span className="font-display text-4xl font-semibold tracking-tight text-gradient">
                {initials}
              </span>
            </div>
            <span className="absolute bottom-5 font-mono text-[10px] tracking-widest text-muted/60 uppercase">
              Portrait à ajouter
            </span>
          </div>
        )}

        {/* Liseré lumineux */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-void to-transparent" aria-hidden="true" />
      </div>

      {location && (
        <figcaption className="absolute bottom-5 left-5 flex items-center gap-2 text-xs text-muted">
          <MapPin className="h-3.5 w-3.5 text-cyan-glow" aria-hidden="true" />
          {location}
        </figcaption>
      )}
    </figure>
  );
}

export default Portrait;
