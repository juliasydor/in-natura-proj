"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { HEADER_OFFSET, registerLenis } from "@/lib/scroll";

/** Rolagem suave só com mouse e sem preferência por movimento reduzido. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const allowed = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!allowed.matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: { offset: -HEADER_OFFSET } });
    registerLenis(lenis);
    return () => {
      registerLenis(null);
      lenis.destroy();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
