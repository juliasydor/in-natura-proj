import { describe, expect, it } from "vitest";
import { chapterAt, mapProgress, stepKnots } from "./story";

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

describe("stepKnots", () => {
  const view = { start: 100, end: 700 };

  it("texto que cabe na tela: a cena chega quando ele está no centro da leitura", () => {
    expect(stepKnots(0.25, { top: 1000, bottom: 1400 }, view)).toEqual([{ scroll: 800, t: 0.25 }]);
  });

  it("texto mais alto que a tela: a cena está pronta no título e espera até o fim", () => {
    const knots = stepKnots(0.25, { top: 1000, bottom: 2000 }, view);
    expect(knots[0]).toEqual({ scroll: 900, t: 0.25 });
    expect(knots[1].scroll).toBe(1300);
    expect(chapterAt(knots[1].t)).toBe("infraestrutura");
  });

  it("não passa do fim da linha do tempo", () => {
    expect(stepKnots(1, { top: 1000, bottom: 2000 }, view)[1].t).toBe(1);
  });
});
