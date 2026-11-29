"use client";

import { useEffect } from "react";

/** Verrouille le scroll du body (menu mobile, modales). */
export function useLockBodyScroll(locked) {
  useEffect(() => {
    if (!locked) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
}

export default useLockBodyScroll;
