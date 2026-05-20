"use client";

import { useEffect, useRef } from "react";

export default function CursorFollower() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;

    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const enter = (e: Event) => {
      const target = e.target as Element | null;
      if (!target) return;
      if (target.closest("a, button, [data-cursor='hover']")) {
        el.classList.add("is-hover");
      }
    };
    const leave = (e: Event) => {
      const target = e.target as Element | null;
      if (!target) return;
      if (target.closest("a, button, [data-cursor='hover']")) {
        el.classList.remove("is-hover");
      }
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", enter, true);
    document.addEventListener("pointerout", leave, true);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", enter, true);
      document.removeEventListener("pointerout", leave, true);
    };
  }, []);

  return <div ref={ref} className="cursor-glass" aria-hidden />;
}
