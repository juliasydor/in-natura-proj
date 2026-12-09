import type Lenis from "lenis";

let lenis: Lenis | null = null;

export const HEADER_OFFSET = 88;

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
}

/** Rola até uma posição ou elemento, respeitando a rolagem suave e o movimento reduzido. */
export function scrollToTarget(target: HTMLElement | number) {
  const offset = typeof target === "number" ? 0 : -HEADER_OFFSET;
  if (lenis) {
    lenis.scrollTo(target, { offset });
    return;
  }
  const top =
    typeof target === "number"
      ? target
      : target.getBoundingClientRect().top + window.scrollY + offset;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}
