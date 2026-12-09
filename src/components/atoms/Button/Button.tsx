"use client";

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "quote" | "primary" | "outline" | "ghost" | "whatsapp";
type Size = "sm" | "md" | "lg";

type Props = {
  variant: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

/** `quote` é exclusivo das ações de orçamento: laranja de assinatura com texto escuro. */
const variants: Record<Variant, string> = {
  quote: "bg-orange-500 text-ink shadow-[0_10px_24px_-12px_#db741a] hover:bg-orange-600",
  primary: "bg-green-700 text-white hover:bg-green-900",
  outline: "border border-green-700/35 text-green-700 hover:border-green-700 hover:bg-green-50",
  ghost: "text-green-700 hover:bg-green-50",
  whatsapp: "bg-whatsapp text-ink hover:brightness-95",
};

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-4 text-[1.0625rem]",
  md: "min-h-12 px-5.5 text-[1.125rem]",
  lg: "min-h-14 px-7 text-[1.25rem]",
};

/** Puxão magnético de até 5px em direção ao cursor, só com mouse. */
function pull(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const el = event.currentTarget;
  const box = el.getBoundingClientRect();
  const x = ((event.clientX - box.left) / box.width - 0.5) * 10;
  const y = ((event.clientY - box.top) / box.height - 0.5) * 8;
  el.style.translate = `${x}px ${y}px`;
}

function release(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.translate = "";
}

export function Button({
  variant,
  size = "md",
  href,
  external,
  className,
  children,
  type = "button",
  ...rest
}: Props) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold leading-tight",
    "transition-[translate,background-color,border-color,filter] duration-300 ease-out-soft",
    "focus-visible:rounded-full disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
  const magnetic = variant === "quote" ? { onPointerMove: pull, onPointerLeave: release } : {};

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...magnetic}
        {...(rest as unknown as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }
  return (
    <button type={type} className={classes} {...magnetic} {...rest}>
      {children}
    </button>
  );
}
