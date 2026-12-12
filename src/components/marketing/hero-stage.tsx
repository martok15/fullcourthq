"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function HeroStage({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = stage.current!;
    const motion = window.matchMedia("(min-width: 801px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;

    function pan(event: PointerEvent) {
      if (!motion.matches || event.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const { left, top, width, height } = hero.getBoundingClientRect();
        hero.style.setProperty("--pan-x", `${Math.round(((event.clientX - left) / width - 0.5) * 16)}px`);
        hero.style.setProperty("--pan-y", `${Math.round(((event.clientY - top) / height - 0.5) * 10)}px`);
      });
    }

    function reset() {
      cancelAnimationFrame(frame);
      hero.style.removeProperty("--pan-x");
      hero.style.removeProperty("--pan-y");
    }

    hero.addEventListener("pointermove", pan);
    hero.addEventListener("pointerleave", reset);
    motion.addEventListener("change", reset);
    return () => {
      reset();
      hero.removeEventListener("pointermove", pan);
      hero.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);

  return (
    <section ref={stage} className="hero" aria-labelledby="hero-title">
      {children}
    </section>
  );
}
