import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BrandTileKind = "agua" | "ceu" | "folha";

type Props = { kind: BrandTileKind; className?: string };

const cloud = "M18 66a11 11 0 0 1 1-22 17 17 0 0 1 32-7 14 14 0 0 1 21 9 10 10 0 0 1 1 20Z";

/** Os três quadrados do logo, com a água correndo, a nuvem passando e a folha balançando. */
const tiles: Record<BrandTileKind, { background: string; art: ReactNode }> = {
  agua: {
    background: "bg-[#a8c3e6]",
    art: (
      <g className="animate-[correr_7s_ease-in-out_infinite_alternate]">
        <path d="M-20 74C14 52 42 64 70 48 88 38 100 28 124 22V120H-20Z" fill="#33488c" />
        <g fill="none" stroke="#a8c3e6" strokeWidth="4">
          <path d="M-20 88C16 66 46 77 76 62 94 52 106 43 124 38" />
          <path d="M-20 102C20 82 50 91 82 77 100 68 110 60 124 56" />
        </g>
      </g>
    ),
  },
  ceu: {
    background: "bg-orange-500",
    art: (
      <g fill="#fff" stroke="#f28c30" strokeWidth="4">
        <path
          d={cloud}
          transform="translate(26 -14)"
          className="animate-[passar_11s_ease-in-out_infinite_alternate]"
        />
        <path
          d={cloud}
          transform="translate(-6 18) scale(.9)"
          className="animate-[passar_8s_ease-in-out_infinite_alternate-reverse]"
        />
      </g>
    ),
  },
  folha: {
    background: "bg-[#6bb14a]",
    art: (
      <>
        <g className="origin-[68px_84px] animate-[balancar_5s_ease-in-out_infinite_alternate]">
          <path d="M2 30C42 22 72 42 68 86 34 84 10 66 2 30Z" fill="#2c4a26" />
          <path
            d="M16 42C38 50 56 64 68 86"
            fill="none"
            stroke="#6bb14a"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
        <path d="M-5 82C24 70 56 92 105 76V105H-5Z" fill="#4a3527" />
      </>
    ),
  },
};

export function BrandTile({ kind, className }: Props) {
  const { background, art } = tiles[kind];
  return (
    <div aria-hidden="true" className={cn("overflow-hidden", background, className)}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="size-full">
        {art}
      </svg>
    </div>
  );
}
