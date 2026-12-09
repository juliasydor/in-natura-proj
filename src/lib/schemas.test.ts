import { describe, expect, it } from "vitest";
import { contactFormSchema, isValidPhone, leadContactSchema } from "./schemas";

const lead = {
  name: "Ana Souza",
  company: "Empresa Teste",
  email: "ana@empresa.com.br",
  phone: "(41) 99999-9999",
  message: "",
  consent: true,
};

describe("isValidPhone", () => {
  it.each(["(41) 99999-9999", "41999999999", "+55 41 3359-2432", "(41) 3359.2432"])(
    "aceita %s",
    (phone) => expect(isValidPhone(phone)).toBe(true),
  );
  it.each(["abc", "1234", "", "41 99999-99999999", "41 9999a-9999"])("recusa '%s'", (phone) =>
    expect(isValidPhone(phone)).toBe(false),
  );
});

describe("leadContactSchema", () => {
  it("aceita um contato completo sem mensagem", () => {
    expect(leadContactSchema.safeParse(lead).success).toBe(true);
  });

  it.each([
    ["name", "   "],
    ["company", ""],
    ["email", "ana@"],
    ["phone", "1234"],
    ["consent", false],
  ])("recusa %s inválido com mensagem em português", (field, value) => {
    const result = leadContactSchema.safeParse({ ...lead, [field]: value });
    expect(result.success).toBe(false);
    const issue = result.error!.issues[0];
    expect(issue.path).toEqual([field]);
    expect(issue.message).not.toMatch(/invalid|expected|required/i);
  });
});

describe("contactFormSchema", () => {
  const contact = { ...lead, company: "", subject: "Informações", message: "Quero saber mais." };

  it("aceita contato sem empresa", () => {
    expect(contactFormSchema.safeParse(contact).success).toBe(true);
  });

  it("exige mensagem e assunto conhecido", () => {
    expect(contactFormSchema.safeParse({ ...contact, message: "  " }).success).toBe(false);
    expect(contactFormSchema.safeParse({ ...contact, subject: "Spam" }).success).toBe(false);
  });
});
