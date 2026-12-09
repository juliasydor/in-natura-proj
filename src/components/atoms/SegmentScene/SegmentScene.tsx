import type { ReactNode } from "react";
import type { SegmentId } from "@/content/types";
import { cn } from "@/lib/cn";

type Props = { id: SegmentId; className?: string };

function Turbine({
  x,
  ground,
  hub,
  blade,
  speed,
}: Record<"x" | "ground" | "hub" | "blade" | "speed", number>) {
  const side = blade * 0.866;
  return (
    <g stroke="currentColor" strokeLinecap="round">
      <path d={`M${x} ${ground}V${hub}`} strokeWidth="4" />
      <path
        d={`M${x} ${hub}v${-blade}M${x} ${hub}l${side} ${blade / 2}M${x} ${hub}l${-side} ${blade / 2}`}
        strokeWidth="3.5"
        className="animate-spin"
        style={{ transformOrigin: `${x}px ${hub}px`, animationDuration: `${speed}s` }}
      />
    </g>
  );
}

/** O chão, a água e a ponte passam das bordas: em blocos largos o desenho continua. */
const waves = `M-240 84${"q10-6 20 0t20 0".repeat(16)}V100H-240Z`;
const spans = [-235, -165, -95, -25, 45, 115, 185, 255, 325];
const bridge = {
  cables: spans.map((x) => `M${x} 22q35 58 70 0`).join(""),
  hangers: spans
    .map((x) => `M${x + 14} 41v23M${x + 25} 49v15M${x + 35} 51v13M${x + 45} 49v15M${x + 56} 41v23`)
    .join(""),
  towers: spans.map((x) => `M${x - 3} 18h6v66h-6Z`).join(""),
};

/** Silhuetas em duas cores, como as do logo: `currentColor` na peça e `--base` no chão. */
const scenes: Record<SegmentId, ReactNode> = {
  infraestrutura: (
    <>
      <path d={bridge.cables} fill="none" stroke="currentColor" strokeWidth="3" />
      <path d={bridge.hangers} stroke="currentColor" strokeWidth="2" />
      <g className="animate-[atravessar_14s_linear_infinite]" fill="currentColor">
        <rect x="0" y="54" width="14" height="9" rx="1.5" />
        <rect x="15.5" y="57" width="6" height="6" rx="1.5" />
      </g>
      <path d={`${bridge.towers}M-240 63h640v5h-640Z`} fill="currentColor" />
      <path
        d={waves}
        fill="var(--base)"
        className="animate-[ondular_4s_linear_infinite] transition-[fill] duration-500"
      />
    </>
  ),
  energia: (
    <>
      <Turbine x={34} ground={86} hub={40} blade={21} speed={7} />
      <Turbine x={84} ground={86} hub={30} blade={27} speed={9} />
      <Turbine x={132} ground={86} hub={48} blade={17} speed={6} />
      <path
        d="M-240 78C-160 92-60 98 0 84 36 68 66 90 98 79S148 70 160 75C220 92 320 70 400 82V100H-240Z"
        fill="var(--base)"
        className="transition-[fill] duration-500"
      />
    </>
  ),
  industria: (
    <>
      <g fill="currentColor">
        <circle
          cx="117"
          cy="14"
          r="7"
          className="[transform-box:fill-box] origin-center animate-[fumaca_4.5s_linear_infinite]"
        />
        <circle
          cx="117"
          cy="14"
          r="7"
          className="[transform-box:fill-box] origin-center animate-[fumaca_4.5s_linear_infinite] [animation-delay:-2.2s]"
        />
        <path d="M22 86V52L42 38V52L62 38V52L82 38V52H110L112 18H122L124 52H140V86Z" />
      </g>
      <path
        d="M32 62h10v9H32ZM52 62h10v9H52ZM72 62h10v9H72ZM104 66h18v20h-18ZM-240 85h640v15h-640Z"
        fill="var(--base)"
        className="transition-[fill] duration-500"
      />
    </>
  ),
  construcao: (
    <>
      <g fill="currentColor">
        <path d="M24 74h48v12H24ZM24 59h48v12H24ZM24 44h48v12H24Z" />
        <path d="M100 16h6v70h-6ZM46 18h98v5H46Z" />
        <path d="M103 6 122 19H84Z" />
        <path d="M130 23h12v10h-12Z" />
        <g className="animate-[carregar_6s_ease-in-out_infinite_alternate]">
          <path d="M57 22h2v12h-2ZM50 32h16v6H50Z" />
        </g>
      </g>
      <path
        d="M-240 85h640v15h-640Z"
        fill="var(--base)"
        className="transition-[fill] duration-500"
      />
    </>
  ),
};

export function SegmentScene({ id, className }: Props) {
  return (
    <svg
      viewBox="0 0 160 96"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      className={cn("overflow-visible", className)}
    >
      {scenes[id]}
    </svg>
  );
}
