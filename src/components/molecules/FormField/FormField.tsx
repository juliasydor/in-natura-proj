"use client";

import { useId, type ReactNode } from "react";
import { FieldError } from "@/components/atoms/FieldError";
import { cn } from "@/lib/cn";

type ControlProps = { id: string; "aria-invalid": boolean; "aria-describedby"?: string };

type Props = {
  label: string;
  optional?: boolean;
  error?: string;
  className?: string;
  children: (control: ControlProps) => ReactNode;
};

/** Rótulo, controle e erro já ligados entre si para leitores de tela. */
export function FormField({ label, optional, error, className, children }: Props) {
  const id = useId();
  const errorId = `${id}-erro`;
  return (
    <div className={cn("flex flex-col", className)}>
      <label htmlFor={id} className="mb-1.5 font-medium text-ink">
        {label}
        {optional && <span className="font-normal text-muted"> (opcional)</span>}
      </label>
      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": error ? errorId : undefined,
      })}
      <FieldError id={errorId} message={error} />
    </div>
  );
}
