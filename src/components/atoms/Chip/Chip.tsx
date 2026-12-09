import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { children: ReactNode; className?: string };

export function Chip({ children, className }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg bg-green-100 px-2.5 py-1 text-[0.9rem] leading-snug font-medium text-green-900",
        className,
      )}
    >
      {children}
    </span>
  );
}
