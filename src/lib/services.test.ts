import { describe, expect, it } from "vitest";
import { services } from "@/content/services";
import { servicesFor } from "./services";

const items = (list: typeof services) =>
  list.flatMap((service) => service.groups.flatMap((group) => group.items));

describe("servicesFor", () => {
  it("sem filtro, mostra todos os serviços e subitens", () => {
    expect(servicesFor("todos")).toEqual(services);
  });

  it("com segmento, só ficam os subitens dele", () => {
    const visible = servicesFor("energia");
    expect(items(visible).every((item) => item.segments.includes("energia"))).toBe(true);
    expect(items(visible)).toHaveLength(
      items(services).filter((item) => item.segments.includes("energia")).length,
    );
  });

  it("serviço sem nenhum subitem do segmento sai da lista", () => {
    const names = servicesFor("construcao").map((service) => service.id);
    expect(names).not.toContain("emissoes");
    expect(names).toContain("licenciamento");
  });
});
