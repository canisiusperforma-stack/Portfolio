/** Utilitaires purs, partagés par tous les composants. */

/** Concatène des classes conditionnelles sans dépendance supplémentaire. */
export function cn(...values) {
  return values
    .flat(Infinity)
    .filter((value) => typeof value === "string" && value.trim() !== "")
    .join(" ")
    .trim();
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function lerp(start, end, amount) {
  return start + (end - start) * amount;
}

/** Formate un nombre pour l'affichage (FR par défaut). */
export function formatNumber(value, locale = "fr-FR") {
  return new Intl.NumberFormat(locale).format(value);
}

/** Retourne une valeur si elle est définie, sinon un fallback. */
export function withFallback(value, fallback) {
  return value === undefined || value === null || value === "" ? fallback : value;
}
