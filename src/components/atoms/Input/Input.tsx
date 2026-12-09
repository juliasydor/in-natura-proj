import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const controlClasses =
  "w-full rounded-xl border border-[#839087] bg-white px-4 py-3 text-small text-ink placeholder:text-muted/80 " +
  "transition-colors duration-200 hover:border-green-700/60 focus:border-green-700 aria-invalid:border-[#b3261e]";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(controlClasses, "min-h-12", className)} {...props} />;
}
