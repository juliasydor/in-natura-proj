import { beforeEach, describe, expect, it } from "vitest";
import { recommend } from "@/lib/recommend";
import { useSimulator } from "./simulator";

const state = () => useSimulator.getState();

beforeEach(() => state().reset());

describe("useSimulator", () => {
  it("começa no passo 1, sem nada escolhido", () => {
    expect(state()).toMatchObject({ step: 1, segment: null, need: null, itemIds: [] });
  });

  it("recalcula as recomendações ao trocar a necessidade, sem sobras da anterior", () => {
    state().setSegment("energia");
    state().setNeed("licenciar");
    state().toggleItem("pgrss");
    state().setNeed("gestao");
    expect(state().itemIds).toEqual(recommend("energia", "gestao"));
  });

  it("mantém a edição de serviços quando a mesma necessidade é confirmada de novo", () => {
    state().setSegment("energia");
    state().setNeed("licenciar");
    state().toggleItem("pgrss");
    state().setNeed("licenciar");
    expect(state().itemIds).toContain("pgrss");
  });

  it("liga e desliga um serviço", () => {
    state().toggleItem("eia-rima");
    expect(state().itemIds).toEqual(["eia-rima"]);
    state().toggleItem("eia-rima");
    expect(state().itemIds).toEqual([]);
  });

  it("abre no passo da necessidade quando vem de um botão de segmento, mesmo após o envio", () => {
    state().setSegment("industria");
    state().setNeed("residuos");
    state().goTo(6);
    state().startWithSegment("energia");
    expect(state()).toMatchObject({ step: 2, segment: "energia", need: "residuos" });
    expect(state().itemIds).toEqual(recommend("energia", "residuos"));
  });

  it("não avança além do que já foi preenchido", () => {
    state().goTo(3);
    expect(state().step).toBe(1);
    state().setSegment("energia");
    state().goTo(4);
    expect(state().step).toBe(2);
  });
});
