import { describe, expect, it } from "vitest";
import { chapterAt, mapProgress } from "./story";

describe("mapProgress", () => {
  // Blocos de alturas desiguais, como um painel mais alto que a tela.
  const knots = [
    { scroll: 0, t: 0 },
    { scroll: 1000, t: 0.25 },
    { scroll: 4000, t: 0.45 },
  ];

  it("interpola por trechos", () => {
    expect(mapProgress(500, knots)).toBeCloseTo(0.125);
    expect(mapProgress(2500, knots)).toBeCloseTo(0.35);
  });

  it("não passa das pontas", () => {
    expect(mapProgress(-50, knots)).toBe(0);
    expect(mapProgress(9999, knots)).toBe(0.45);
  });

  it("não dá NaN com nós colados nem sem nós", () => {
    const glued = [
      { scroll: 0, t: 0 },
      { scroll: 0, t: 0.25 },
    ];
    expect(mapProgress(10, glued)).toBe(0.25);
    expect(mapProgress(10, [])).toBe(0);
  });
});

it("chapterAt devolve o capítulo de cada trecho", () => {
  expect([0, 0.2, 0.4, 0.6, 0.8, 0.95].map(chapterAt)).toEqual([
    "intro",
    "infraestrutura",
    "energia",
    "industria",
    "construcao",
    "final",
  ]);
});
