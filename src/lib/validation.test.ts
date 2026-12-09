import type { Resolver } from "react-hook-form";
import { describe, expect, it, vi } from "vitest";
import { contactResolver, lazyResolver, leadResolver } from "./validation";

const options = { fields: {}, shouldUseNativeValidation: false };
const lead = {
  name: "Ana",
  company: "ACME",
  email: "ana@acme.com.br",
  phone: "(41) 99999-9999",
  message: "",
  consent: true,
};

describe("validação sob demanda", () => {
  it("só baixa o validador na primeira validação", async () => {
    const resolver: Resolver<{ consent: boolean }> = async (values) => ({ values, errors: {} });
    const load = vi.fn(async () => resolver);
    const lazy = lazyResolver(load);
    expect(load).not.toHaveBeenCalled();
    const values = { consent: true };
    await expect(lazy(values, undefined, options)).resolves.toEqual({ values, errors: {} });
  });

  it("sem conexão para baixar, avisa em vez de falhar calado", async () => {
    const lazy = lazyResolver(() => Promise.reject(new Error("offline")));
    const result = await lazy({ consent: true }, undefined, options);
    expect(result.errors.consent?.message).toMatch(/conexão/);
  });

  it("aplica as regras de cada formulário", async () => {
    expect((await leadResolver(lead, undefined, options)).errors).toEqual({});
    const empty = await leadResolver({ ...lead, name: " " }, undefined, options);
    expect(empty.errors.name?.message).toBe("Informe seu nome.");
    const contact = { ...lead, subject: "Outro" as const, message: "" };
    const missing = await contactResolver(contact, undefined, options);
    expect(missing.errors.message?.message).toBe("Escreva sua mensagem.");
  });
});
