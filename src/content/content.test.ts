import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { about } from "./about";
import { cases } from "./cases";
import { clients } from "./clients";
import { posts } from "./posts";
import { segments } from "./segments";
import { allItems, itemById, services } from "./services";
import { needs } from "./simulator";
import { stats } from "./stats";
import { team } from "./team";

describe("conteúdo", () => {
  it("tem ids de subitens únicos", () => {
    expect(new Set(allItems.map((item) => item.id)).size).toBe(allItems.length);
  });

  it("só cita subitens que existem", () => {
    const cited = [
      ...segments.flatMap((segment) => segment.highlights),
      ...needs.flatMap((need) => need.itemIds),
    ];
    expect(cited.filter((id) => !itemById.has(id))).toEqual([]);
  });

  // Mínimos, não valores exatos: cases, posts e clientes novos entram sem mexer aqui.
  it.each([
    ["serviços", services, 8],
    ["segmentos", segments, 4],
    ["equipe", team, 25],
    ["posts", posts, 12],
    ["cases", cases, 4],
    ["especialidades", about.specialties, 16],
    ["valores", about.values, 6],
    ["clientes", clients, 11],
  ])("mantém todo o conteúdo oficial: %s", (_, list, official) => {
    expect(list.length).toBeGreaterThanOrEqual(official);
  });

  it("usa os indicadores do briefing", () => {
    expect(stats.map((stat) => stat.value).sort((a, b) => a - b)).toEqual([15, 40, 600, 1000]);
  });

  it("destaca de 6 a 10 serviços aplicáveis em cada segmento", () => {
    for (const segment of segments) {
      expect(segment.highlights.length).toBeGreaterThanOrEqual(6);
      expect(segment.highlights.length).toBeLessThanOrEqual(10);
      for (const id of segment.highlights) {
        expect(itemById.get(id)?.segments, `${id} em ${segment.id}`).toContain(segment.id);
      }
    }
  });

  it("aplica todo subitem a pelo menos um segmento", () => {
    expect(allItems.filter((item) => item.segments.length === 0)).toEqual([]);
  });

  it("aponta só para imagens que existem em public/", () => {
    const images = [...cases, ...posts]
      .map((entry) => entry.image)
      .concat(team.map((p) => p.photo));
    expect(images.filter((src) => !existsSync(`public${src}`))).toEqual([]);
  });

  it("lista os posts do mais recente para o mais antigo", () => {
    const dates = posts.map((post) => post.date);
    expect(dates).toEqual([...dates].sort().reverse());
  });
});
