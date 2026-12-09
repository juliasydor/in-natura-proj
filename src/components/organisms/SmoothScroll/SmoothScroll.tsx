"use client";

import Lenis from "lenis";
import { LazyMotion, MotionConfig, type FeatureBundle } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { registerLenis } from "@/lib/scroll";

/**
 * O motor de animação chega depois da primeira pintura. Se não chegar, `data-motion="off"`
 * mostra por CSS o que começaria transparente.
 */
const loadFeatures = () =>
  import("@/lib/motionFeatures").then(
    (module) => module.domAnimation,
    () => {
      document.documentElement.dataset.motion = "off";
      return {} as FeatureBundle;
    },
  );

/** Rolagem suave só com mouse e sem preferência por movimento reduzido. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const allowed = window.matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    if (!allowed.matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: true });
    registerLenis(lenis);
    return () => {
      registerLenis(null);
      lenis.destroy();
    };
  }, []);

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
