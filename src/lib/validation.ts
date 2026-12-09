import type { FieldErrors, Resolver } from "react-hook-form";
import type { ContactForm, LeadContact } from "./schemas";

const OFFLINE = "Não foi possível verificar os campos. Confira sua conexão e tente de novo.";

/** Baixa o validador só quando ele é usado: quem não preenche formulário não paga por ele. */
export function lazyResolver<T extends { consent: boolean }>(
  load: () => Promise<Resolver<T>>,
): Resolver<T> {
  return async (values, context, options) => {
    const resolver = await load().catch(() => null);
    if (resolver) return resolver(values, context, options);
    // Num campo de verdade: o react-hook-form descarta `root` e trataria o envio como válido.
    const errors = { consent: { type: "load", message: OFFLINE } } as FieldErrors<T>;
    return { values: {}, errors };
  };
}

const resolvers = () => import("./resolvers");

/** Para o `onFocus` dos formulários: no envio, o validador já chegou. */
export const preloadValidation = () => void resolvers().catch(() => {});

export const leadResolver = lazyResolver<LeadContact>(async () => (await resolvers()).leadResolver);
export const contactResolver = lazyResolver<ContactForm>(
  async () => (await resolvers()).contactResolver,
);
