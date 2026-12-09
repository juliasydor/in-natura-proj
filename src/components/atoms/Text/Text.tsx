import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = { children: ReactNode; size?: "lg" | "md" | "sm"; className?: string };

const sizes = {
  lg: "text-[1.2rem] leading-[1.6]",
  md: "text-[1.0625rem] leading-[1.65]",
  sm: "text-[0.95rem] leading-[1.55]",
};

export function Text({ children, size = "md", className }: Props) {
  return (
    <p className={cn("max-w-[68ch] text-pretty text-muted", sizes[size], className)}>{children}</p>
  );
}
