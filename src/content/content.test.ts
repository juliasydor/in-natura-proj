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

  it("mantém as contagens oficiais do inventário", () => {
    expect({
      services: services.length,
      segments: segments.length,
      team: team.length,
      posts: posts.length,
      cases: cases.length,
      specialties: about.specialties.length,
      values: about.values.length,
      clients: clients.length,
    }).toEqual({
      services: 8,
      segments: 4,
      team: 25,
      posts: 12,
      cases: 4,
      specialties: 16,
      values: 6,
      clients: 11,
    });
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
