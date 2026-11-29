/**
 * Résout l'URL publique du site.
 *
 * Priorité :
 * 1. `NEXT_PUBLIC_SITE_URL` (renseignée manuellement, ex. dans Vercel)
 * 2. Variables automatiques de Vercel (`VERCEL_PROJECT_PRODUCTION_URL` puis `VERCEL_URL`)
 * 3. `http://localhost:3000` en développement
 *
 * Les variables Vercel n'incluent pas le protocole : on ajoute `https://`.
 */
export function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit && explicit.trim() !== "") {
    return explicit.trim().replace(/\/+$/, "");
  }

  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercel && vercel.trim() !== "") {
    const host = vercel.trim().replace(/^https?:\/\//, "").replace(/\/+$/, "");
    return `https://${host}`;
  }

  return "http://localhost:3000";
}
