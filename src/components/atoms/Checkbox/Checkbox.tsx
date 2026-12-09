import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = ComponentProps<"input"> & { label: ReactNode };

export function Checkbox({ label, className, ...props }: Props) {
  return (
    <label
      className={cn("flex cursor-pointer items-start gap-3 text-[0.95rem] leading-snug", className)}
    >
      <input
        type="checkbox"
        className="mt-0.5 size-5 shrink-0 cursor-pointer rounded accent-green-700"
        {...props}
      />
      <span>{label}</span>
    </label>
  );
}
