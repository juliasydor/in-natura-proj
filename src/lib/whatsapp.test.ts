import { expect, it } from "vitest";
import { site } from "@/content/site";
import { leadMessage, whatsappLink } from "./whatsapp";

it("codifica a mensagem na URL", () => {
  expect(whatsappLink("Olá & até")).toBe(
    `https://wa.me/${site.whatsapp}?text=Ol%C3%A1%20%26%20at%C3%A9`,
  );
});

it("abre a conversa sem texto quando não há mensagem", () => {
  expect(whatsappLink()).toBe(`https://wa.me/${site.whatsapp}`);
});

it("resume a solicitação com segmento, necessidade e serviços", () => {
  const text = leadMessage({
    segment: "energia",
    need: "licenciar",
    needText: "",
    city: "Curitiba",
    deadline: "imediato",
    itemIds: ["eia-rima", "aai"],
  });
  expect(text).toContain("Energia");
  expect(text).toContain("Licenciar um novo empreendimento ou ampliação");
  expect(text).toContain("EIA/RIMA");
  expect(text).toContain("Curitiba");
  expect(text).toContain("Imediato");
});

it("omite o que não foi informado", () => {
  const text = leadMessage({
    segment: "nao-sei",
    need: "outra",
    needText: "Preciso de um laudo",
    city: "",
    deadline: null,
    itemIds: [],
  });
  expect(text).toContain("Preciso de um laudo");
  expect(text).not.toMatch(/Prazo|Local|Serviços|undefined|null/);
});
