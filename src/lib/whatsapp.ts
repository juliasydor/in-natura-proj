import { segmentById } from "@/content/segments";
import { itemLabel } from "@/content/services";
import { deadlines, needs } from "@/content/simulator";
import { site } from "@/content/site";
import type { NeedId } from "@/content/types";
import type { SegmentChoice } from "./recommend";

export type LeadRequest = {
  segment: SegmentChoice;
  need: NeedId;
  needText: string;
  city: string;
  deadline: string | null;
  itemIds: string[];
};

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const segmentLabel = (segment: SegmentChoice) =>
  segment === "nao-sei" ? "Ainda não sei" : segmentById(segment).name;

export const needLabel = (request: Pick<LeadRequest, "need" | "needText">) =>
  request.need === "outra" && request.needText.trim()
    ? request.needText.trim()
    : needs.find((need) => need.id === request.need)!.label;

export const deadlineLabel = (id: string | null) =>
  deadlines.find((deadline) => deadline.id === id)?.label;

/** Resumo em texto da solicitação, para abrir a conversa já com contexto. */
export function leadMessage(request: LeadRequest) {
  const deadline = deadlineLabel(request.deadline);
  return [
    "Olá! Fiz uma simulação no site da In Natura.",
    `Segmento: ${segmentLabel(request.segment)}`,
    `Necessidade: ${needLabel(request)}`,
    request.city.trim() && `Local: ${request.city.trim()}`,
    deadline && `Prazo: ${deadline}`,
    request.itemIds.length > 0 &&
      `Serviços:\n${request.itemIds.map((id) => `- ${itemLabel(id)}`).join("\n")}`,
  ]
    .filter(Boolean)
    .join("\n");
}
