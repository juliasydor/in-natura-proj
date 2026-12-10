import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  /** Descrição da faixa para leitores de tela. */
  label: string;
  duration?: number;
  reverse?: boolean;
  /** Repetições da lista. Todas menos uma, juntas, precisam cobrir a tela mais larga. */
  copies?: number;
  className?: string;
};

/**
 * Faixa contínua que pausa com o mouse em cima. `children` deve ser uma lista de <li>.
 * Com movimento reduzido, vira uma lista comum que quebra linha.
 */
export function Marquee({ children, label, duration = 40, reverse, copies = 2, className }: Props) {
  const list =
    "flex shrink-0 items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6";
  return (
    <div
      className={cn(
        "group overflow-hidden motion-safe:[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]",
        className,
      )}
      style={{ "--marquee-duration": `${duration}s`, "--marquee-copies": copies } as CSSProperties}
    >
      <div
        className="flex w-max group-hover:[animation-play-state:paused] motion-safe:animate-marquee motion-reduce:w-full"
        // Inline porque o atalho `animation` da classe desfaz qualquer classe de direção.
        style={{ animationDirection: reverse ? "reverse" : undefined }}
      >
        <ul aria-label={label} className={list}>
          {children}
        </ul>
        {Array.from({ length: copies - 1 }, (_, index) => (
          <ul key={index} aria-hidden="true" className={cn(list, "motion-reduce:hidden")}>
            {children}
          </ul>
        ))}
      </div>
    </div>
  );
}
