import type Lenis from "lenis";

let lenis: Lenis | null = null;

/** Altura reservada ao menu fixo. Igual ao `scroll-padding-top` de globals.css. */
export const HEADER_OFFSET = 88;

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
}

/** Rola até uma posição ou elemento, respeitando a rolagem suave e o movimento reduzido. */
export function scrollToTarget(target: HTMLElement | number) {
  if (lenis) {
    // O Lenis já desconta o `scroll-padding-top`.
    lenis.scrollTo(target);
    return;
  }
  const top =
    typeof target === "number"
      ? target
      : target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}

/** Trava a rolagem suave enquanto um painel modal está aberto. */
export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop();
  else lenis?.start();
}
