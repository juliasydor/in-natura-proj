import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, leadContactSchema } from "./schemas";

export const leadResolver = zodResolver(leadContactSchema);
export const contactResolver = zodResolver(contactFormSchema);
