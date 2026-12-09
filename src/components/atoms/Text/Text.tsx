import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { children: ReactNode; size?: "lg" | "md" | "sm"; className?: string };

const sizes = {
  lg: "text-lead leading-[1.5]",
  md: "text-body leading-[1.55]",
  sm: "text-small leading-[1.55]",
};

export function Text({ children, size = "md", className }: Props) {
  return (
    <p className={cn("max-w-[68ch] text-pretty text-muted", sizes[size], className)}>{children}</p>
  );
}
