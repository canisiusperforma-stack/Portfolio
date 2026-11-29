import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main-content" className="relative grid min-h-screen place-items-center overflow-hidden bg-void">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-x relative text-center">
        <p className="eyebrow">Erreur 404</p>
        <h1 className="mt-4 font-display text-6xl font-bold text-gradient md:text-8xl">404</h1>
        <p className="mt-4 text-muted">Cette page n&apos;existe pas ou a été déplacée.</p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm text-ink transition-colors hover:border-cyan-glow/40"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Retour à l&apos;accueil
        </Link>
      </div>
    </main>
  );
}
