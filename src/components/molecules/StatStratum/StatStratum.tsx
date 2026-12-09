import type { ReactNode } from "react";
import { Container } from "@/components/atoms/Container";
import { Counter } from "@/components/atoms/Counter";
import { HatchPattern, type Hatch } from "@/components/atoms/HatchPattern";
import { StrataEdge } from "@/components/atoms/StrataEdge";
import type { Stat } from "@/content/types";
import { cn } from "@/lib/cn";

type Props = {
  stat: Stat;
  hatch: Hatch;
  /** Classe de fundo da camada e a mesma cor em texto, para o perfil do topo. */
  background: string;
  edge: string;
  flip?: boolean;
  className?: string;
  children?: ReactNode;
};

/** Uma camada do perfil de terreno com o indicador dentro. */
export function StatStratum({ stat, hatch, background, edge, flip, className, children }: Props) {
  return (
    <li className="relative">
      <StrataEdge flip={flip} className={cn("relative z-10 -mt-10 sm:-mt-16", edge)} />
      <div className={cn("relative -mt-px overflow-hidden text-white", background, className)}>
        <HatchPattern
          kind={hatch}
          className="inset-0 opacity-25 [mask-image:linear-gradient(90deg,transparent_38%,#000)]"
        />
        <Container className="relative flex items-center justify-between gap-6 pt-4 pb-16 sm:pt-6 sm:pb-24">
          <p className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:items-baseline">
            <Counter
              value={stat.value}
              prefix={stat.prefix}
              className="font-display text-[clamp(3.75rem,2rem+8vw,9rem)] leading-[0.9] font-semibold tracking-[-0.035em] tabular-nums"
            />
            <span className="font-display text-[clamp(1.25rem,1rem+1vw,1.9rem)] leading-tight">
              {stat.label}
            </span>
          </p>
          {children}
        </Container>
      </div>
    </li>
  );
}
