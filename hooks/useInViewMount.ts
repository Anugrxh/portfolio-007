"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Returns `[ref, mounted, inView]`.
 * - `mounted` flips true on first intersection and stays true (heavy
 *   children mount lazily on first approach and never unmount, so revisits
 *   are instant — no re-init flash).
 * - `inView` tracks current visibility so callers can pause expensive work
 *   (e.g. r3f Canvas frameloop) while the section is offscreen.
 */
export function useInViewMount<T extends HTMLElement = HTMLDivElement>(
  rootMargin = "300px",
) {
  const ref = useRef<T>(null);
  const [mounted, setMounted] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setMounted(true);
      setInView(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setMounted(true);
      },
      { rootMargin, threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return [ref, mounted, inView] as const;
}
