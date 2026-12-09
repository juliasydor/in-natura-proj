const format = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" });

/** "2022-12-13" → "13 de dezembro de 2022", sem depender do fuso de quem lê. */
export const longDate = (iso: string) => format.format(new Date(iso));
