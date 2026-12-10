import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { children: ReactNode; className?: string };

/** Ocupa quase toda a janela; só para de crescer em telas ultralargas. */
export function Container({ children, className }: Props) {
  return (
    <div className={cn("mx-auto w-full max-w-[160rem] px-(--gutter)", className)}>{children}</div>
  );
}
