import { itemById } from "@/content/services";
import { needs } from "@/content/simulator";
import type { NeedId, SegmentId } from "@/content/types";

export type SegmentChoice = SegmentId | "nao-sei";

const MAX_RECOMMENDED = 6;

/** Serviços da necessidade que se aplicam ao segmento; sem interseção, os da necessidade. */
export function recommend(segment: SegmentChoice, needId: NeedId): string[] {
  const ids = needs.find((need) => need.id === needId)?.itemIds ?? [];
  const applicable =
    segment === "nao-sei" ? ids : ids.filter((id) => itemById.get(id)?.segments.includes(segment));
  return (applicable.length > 0 ? applicable : ids).slice(0, MAX_RECOMMENDED);
}
