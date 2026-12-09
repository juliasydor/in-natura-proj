import { describe, expect, it } from "vitest";
import { segments } from "@/content/segments";
import { itemById } from "@/content/services";
import { needs } from "@/content/simulator";
import { recommend } from "./recommend";

describe("recommend", () => {
  it("não pré-marca nada para 'outra necessidade'", () => {
    expect(recommend("energia", "outra")).toEqual([]);
  });

  it("usa só a lista da necessidade quando o segmento é desconhecido", () => {
    const gestao = needs.find((need) => need.id === "gestao")!;
    expect(recommend("nao-sei", "gestao")).toEqual(gestao.itemIds);
  });

  it("limita a 6 itens, na ordem da necessidade", () => {
    const residuos = needs.find((need) => need.id === "residuos")!;
    expect(recommend("nao-sei", "residuos")).toEqual(residuos.itemIds.slice(0, 6));
  });

  it("deixa de fora o que não se aplica ao segmento", () => {
    expect(recommend("construcao", "licenciar")).not.toContain("eia-rima");
    expect(recommend("industria", "residuos")).not.toContain("pgrcc");
  });

  it("nunca fica vazio nem passa de 6 numa necessidade com itens", () => {
    for (const segment of segments) {
      for (const need of needs.filter((entry) => entry.id !== "outra")) {
        const ids = recommend(segment.id, need.id);
        expect(ids.length, `${segment.id} x ${need.id}`).toBeGreaterThan(0);
        expect(ids.length).toBeLessThanOrEqual(6);
        const aplicaveis = need.itemIds.filter((id) =>
          itemById.get(id)!.segments.includes(segment.id),
        );
        expect(ids).toEqual((aplicaveis.length ? aplicaveis : need.itemIds).slice(0, 6));
      }
    }
  });
});
