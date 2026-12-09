import { useId } from "react";
import { cn } from "@/lib/cn";

export type Hatch = "vegetacao" | "solo" | "argila" | "rocha";

type Props = { kind: Hatch; className?: string };

/** Hachuras usadas em perfis de sondagem: vegetação, solo, argila e rocha. */
const tiles: Record<Hatch, { w: number; h: number; d: string }> = {
  vegetacao: { w: 44, h: 36, d: "M8 18v-8M4 18l-2-6M12 18l2-6M30 34v-8M26 34l-2-6M34 34l2-6" },
  solo: { w: 40, h: 40, d: "M6 8h.01M26 4h.01M16 20h.01M34 24h.01M4 32h.01M24 36h.01" },
  argila: { w: 64, h: 28, d: "M4 7h22M40 7h14M14 21h30M54 21h6" },
  rocha: { w: 60, h: 48, d: "M0 1h60M0 25h60M18 1v24M46 25v24" },
};

export function HatchPattern({ kind, className }: Props) {
  const id = useId();
  const tile = tiles[kind];
  return (
    <svg aria-hidden="true" className={cn("pointer-events-none absolute size-full", className)}>
      <defs>
        <pattern id={id} width={tile.w} height={tile.h} patternUnits="userSpaceOnUse">
          <path
            d={tile.d}
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth={kind === "solo" ? 4 : 2}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
