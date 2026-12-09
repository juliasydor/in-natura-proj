import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Sem isto, `text-hero` e `text-title` seriam lidos como cores e descartados.
const merge = extendTailwindMerge({
  extend: { classGroups: { "font-size": [{ text: ["hero", "title"] }] } },
});

export const cn = (...inputs: ClassValue[]) => merge(clsx(inputs));
