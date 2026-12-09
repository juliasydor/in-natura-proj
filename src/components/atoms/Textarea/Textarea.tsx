import type { ComponentProps } from "react";
import { controlClasses } from "@/components/atoms/Input";
import { cn } from "@/lib/cn";

export function Textarea({ className, rows = 4, ...props }: ComponentProps<"textarea">) {
  return <textarea rows={rows} className={cn(controlClasses, "resize-y", className)} {...props} />;
}
