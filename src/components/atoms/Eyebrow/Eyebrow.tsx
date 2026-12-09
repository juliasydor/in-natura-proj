import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { children: ReactNode; className?: string };

/** Rótulo técnico em fonte mono. Usar só quando informa algo (posição, data, lugar). */
export function Eyebrow({ children, className }: Props) {
  return (
    <p className={cn("font-mono text-label leading-snug text-green-700", className)}>{children}</p>
  );
}
