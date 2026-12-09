import { z } from "zod";

/** Telefone brasileiro com DDD, com ou sem +55 e pontuação. */
export function isValidPhone(value: string) {
  if (!/^[\d\s()+.-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, "");
  const local = digits.length > 11 && digits.startsWith("55") ? digits.slice(2) : digits;
  return local.length === 10 || local.length === 11;
}

const required = (message: string) => z.string().trim().min(1, message);

const base = {
  name: required("Informe seu nome."),
  email: z.string().trim().pipe(z.email("Informe um e-mail válido, como nome@empresa.com.br.")),
  phone: z.string().refine(isValidPhone, "Informe o telefone com DDD, como (41) 99999-9999."),
  consent: z.boolean().refine(Boolean, "Marque para autorizar o contato."),
};

export const leadContactSchema = z.object({
  ...base,
  company: required("Informe o nome da empresa."),
  message: z.string(),
});

export const contactSubjects = ["Orçamento", "Informações", "Outro"] as const;

export const contactFormSchema = z.object({
  ...base,
  company: z.string(),
  subject: z.enum(contactSubjects, "Escolha um assunto."),
  message: required("Escreva sua mensagem."),
});

export type LeadContact = z.infer<typeof leadContactSchema>;
export type ContactForm = z.infer<typeof contactFormSchema>;
