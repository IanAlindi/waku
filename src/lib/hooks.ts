"use client";

import { useSyncExternalStore } from "react";

const RM = "(prefers-reduced-motion: reduce)";

/** True when the visitor asked their device for less motion. False on the server. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(RM);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => window.matchMedia(RM).matches,
    () => false,
  );
}
