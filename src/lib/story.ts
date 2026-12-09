import type { SegmentId } from "@/content/types";

export type Chapter = SegmentId | "intro" | "final";
export type Knot = { scroll: number; t: number };

/** Momento da linha do tempo (0 a 1) em que cada bloco de texto está no centro da leitura. */
export const stepProgress: Record<Chapter, number> = {
  intro: 0,
  infraestrutura: 0.25,
  energia: 0.45,
  industria: 0.65,
  construcao: 0.835,
  final: 1,
};

const limits: [number, Chapter][] = [
  [0.15, "intro"],
  [0.35, "infraestrutura"],
  [0.55, "energia"],
  [0.75, "industria"],
  [0.92, "construcao"],
];

export const chapterAt = (t: number): Chapter =>
  limits.find(([limit]) => t < limit)?.[1] ?? "final";

/** Quanto a linha do tempo anda enquanto se lê um texto mais alto que a tela. */
const HOLD = 0.05;

/**
 * Rolagem em que a cena chega ao momento `t` de um bloco. `panel` é o texto na página e `view`,
 * a faixa livre da tela. Texto mais alto que ela: a cena chega com o título e espera até o fim.
 */
export function stepKnots(
  t: number,
  panel: { top: number; bottom: number },
  view: { start: number; end: number },
): Knot[] {
  const first = panel.top - view.start;
  const last = panel.bottom - view.end;
  if (last <= first) return [{ scroll: Math.max(0, (first + last) / 2), t }];
  return [
    { scroll: Math.max(0, first), t },
    { scroll: Math.max(0, last), t: Math.min(1, t + HOLD) },
  ];
}

/** Posição de rolagem → linha do tempo, interpolando entre blocos de qualquer altura. */
export function mapProgress(scroll: number, knots: Knot[]): number {
  if (knots.length === 0) return 0;
  if (scroll < knots[0].scroll) return knots[0].t;
  for (let index = 1; index < knots.length; index++) {
    const from = knots[index - 1];
    const to = knots[index];
    if (scroll < to.scroll) {
      return from.t + ((scroll - from.scroll) / (to.scroll - from.scroll)) * (to.t - from.t);
    }
  }
  return knots[knots.length - 1].t;
}

/** Lido a cada quadro pela cena, sem passar pelo React. */
export const storyProgress = { target: 0, current: 0 };
