import { services } from "@/content/services";
import type { SegmentId, Service } from "@/content/types";

/** Só os subitens do segmento; serviços que ficam sem nenhum saem da lista. */
export function servicesFor(filter: SegmentId | "todos"): Service[] {
  if (filter === "todos") return services;
  return services
    .map((service) => ({
      ...service,
      groups: service.groups
        .map((group) => ({
          ...group,
          items: group.items.filter((item) => item.segments.includes(filter)),
        }))
        .filter((group) => group.items.length > 0),
    }))
    .filter((service) => service.groups.length > 0);
}
