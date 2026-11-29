import { cn } from "@/lib/utils";

/**
 * Enveloppe de section : identifiant d'ancrage, grille technique optionnelle
 * et halo lumineux. Composant serveur, sans état.
 */
export function SectionShell({
  id,
  children,
  className,
  grid = false,
  glow = false,
  as: Tag = "section",
}) {
  return (
    <Tag id={id} className={cn("section", className)}>
      {grid && (
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      )}
      {glow && (
        <div
          className="pointer-events-none absolute left-1/2 top-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-electric/10 blur-[130px]"
          aria-hidden="true"
        />
      )}
      <div className="container-x relative z-10">{children}</div>
    </Tag>
  );
}

export default SectionShell;
