import { useId } from "react";
import type { ServiceId } from "@/content/types";
import { cn } from "@/lib/cn";

type Props = { id: ServiceId; className?: string };

/** Amostras de legenda cartográfica: uma cor e uma hachura por serviço. */
const swatches: Record<ServiceId, { fill: string; ink: string; d: string; dots?: boolean }> = {
  licenciamento: { fill: "#2f641d", ink: "#8fca72", d: "M-4 16 16-4M0 24 24 0M8 28 28 8" },
  "sistema-de-gestao": { fill: "#8fca72", ink: "#2f641d", d: "M0 6h24M0 18h24M6 0v24M18 0v24" },
  efluentes: {
    fill: "#5b8fd9",
    ink: "#fff",
    d: "M0 6q6-6 12 0t12 0M0 18q6-6 12 0t12 0",
  },
  emissoes: {
    fill: "#f28c30",
    ink: "#fff",
    d: "M6 5h.01M18 11h.01M6 17h.01M18 23h.01",
    dots: true,
  },
  "residuos-solidos": { fill: "#fde8d3", ink: "#db741a", d: "M6 2l5 8H1ZM18 13l5 8H13Z" },
  topografia: {
    fill: "#dcefd2",
    ink: "#2f641d",
    d: "M-2 8C6 0 14 14 26 6M-2 16C6 8 14 22 26 14M-2 24C6 16 14 30 26 22",
  },
  socioambiental: { fill: "#bcd3f2", ink: "#2d5ea8", d: "M6 3v7M2.5 6.5h7M18 14v7M14.5 17.5h7" },
  geologia: { fill: "#4a3527", ink: "#c9a88d", d: "M0 1h24M0 13h24M8 1v12M18 13v12" },
};

export function LegendSwatch({ id, className }: Props) {
  const patternId = useId();
  const { fill, ink, d, dots } = swatches[id];
  return (
    <svg aria-hidden="true" className={cn("size-12 shrink-0 rounded-[10px]", className)}>
      <pattern id={patternId} width="24" height="24" patternUnits="userSpaceOnUse">
        <path
          d={d}
          fill="none"
          stroke={ink}
          strokeWidth={dots ? 5 : 1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </pattern>
      <rect width="100%" height="100%" fill={fill} />
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
