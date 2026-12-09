import { storyProgress } from "@/lib/story";

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export const smooth = (value: number) => {
  const x = clamp01(value);
  return x * x * (3 - 2 * x);
};

/** Passa um pouco do alvo e volta, para as peças "encaixarem". */
export const settle = (value: number) => {
  const x = clamp01(value) - 1;
  return 1 + 2.2 * x * x * x + 1.2 * x * x;
};

export const mix = (from: number, to: number, t: number) => from + (to - from) * t;

/** Quanto da janela [at, at + span] da linha do tempo já passou. */
export const windowProgress = (at: number, span: number) =>
  clamp01((storyProgress.current - at) / span);

/** Aleatório com semente: a floresta é sempre a mesma. */
export function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
