import type { ContactForm, LeadContact } from "@/lib/schemas";
import type { LeadRequest } from "@/lib/whatsapp";

export type Lead =
  | { source: "simulador"; request: LeadRequest; contact: LeadContact }
  | { source: "contato"; contact: ContactForm };

/**
 * Envio simulado: nenhum dado sai do navegador nesta fase.
 * Na fase de servidor, só esta função muda (e-mail do comercial, CRM).
 */
export async function submitLead(lead: Lead): Promise<{ ok: true }> {
  void lead;
  await new Promise((resolve) => setTimeout(resolve, 1200));
  return { ok: true };
}
