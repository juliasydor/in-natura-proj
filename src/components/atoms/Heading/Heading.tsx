import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  as?: "h1" | "h2" | "h3" | "h4";
  size?: "hero" | "title" | "lg" | "md" | "sm";
  id?: string;
  children: ReactNode;
  className?: string;
};

const sizes = {
  hero: "text-hero font-semibold",
  title: "text-title font-semibold",
  lg: "text-[clamp(1.6rem,1.2rem+1.4vw,2.35rem)] leading-[1.1] tracking-[-0.025em] font-semibold",
  md: "text-[1.4rem] leading-tight tracking-[-0.02em] font-semibold",
  sm: "text-[1.125rem] leading-snug tracking-[-0.01em] font-semibold",
};

export function Heading({ as: Tag = "h2", size = "title", id, children, className }: Props) {
  return (
    <Tag id={id} className={cn("font-display text-balance text-green-900", sizes[size], className)}>
      {children}
    </Tag>
  );
}
