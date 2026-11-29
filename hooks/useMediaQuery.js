"use client";

import { useEffect, useState } from "react";

/** Détecte une media query côté client, avec valeur initiale sûre pour le SSR. */
export function useMediaQuery(query, defaultValue = false) {
  const [matches, setMatches] = useState(defaultValue);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);

    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}

/** Raccourcis fréquents. */
export function useIsMobile() {
  return useMediaQuery("(max-width: 767px)", false);
}

export function useIsDesktop() {
  return useMediaQuery("(min-width: 1024px)", false);
}
