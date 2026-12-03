"use client";

import { useEffect, useState } from "react";

/** SSR-safe media query hook (renders the desktop layout first, then corrects). */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);
  return matches;
}

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
