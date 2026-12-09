import type { ReactNode } from "react";
import { segments } from "@/content/segments";
import type { SegmentId } from "@/content/types";
import { cn } from "@/lib/cn";
import { points, project } from "@/lib/iso";
import type { SegmentChoice } from "@/lib/recommend";

type BoxProps = {
  at: [number, number, number];
  size: [number, number, number];
  color: string;
};

/** `--fade` clareia as peças dos segmentos não escolhidos, sem deixá-las transparentes. */
const shade = (color: string, dark: number) => ({
  fill: `color-mix(in srgb, color-mix(in srgb, ${color}, #12300d ${dark}%), #f1f8ec var(--fade))`,
  transition: "fill .5s",
});

/** Caixa isométrica: topo claro, lado esquerdo médio, lado direito escuro. */
function IsoBox({ at: [x, y, z], size: [w, d, h], color }: BoxProps) {
  const t = z + h;
  return (
    <g>
      <polygon
        points={points([x, y + d, z], [x + w, y + d, z], [x + w, y + d, t], [x, y + d, t])}
        style={shade(color, 18)}
      />
      <polygon
        points={points([x + w, y, z], [x + w, y + d, z], [x + w, y + d, t], [x + w, y, t])}
        style={shade(color, 34)}
      />
      <polygon
        points={points([x, y, t], [x + w, y, t], [x + w, y + d, t], [x, y + d, t])}
        style={shade(color, 0)}
      />
    </g>
  );
}

function Turbine({ at }: { at: [number, number] }) {
  const [x1, y1] = project(...at);
  const [x2, y2] = project(at[0], at[1], 4.4);
  return (
    <g stroke="#fff" strokeLinecap="round">
      <path d={`M${x1} ${y1}L${x2} ${y2}`} strokeWidth="3.5" />
      <g
        strokeWidth="3"
        className="animate-[spin_7s_linear_infinite]"
        style={{ transformOrigin: `${x2}px ${y2}px` }}
      >
        <path d={`M${x2} ${y2}v-22M${x2} ${y2}l19 11M${x2} ${y2}l-19 11`} />
      </g>
    </g>
  );
}

const models: Record<SegmentId, { origin: [number, number]; scene: ReactNode }> = {
  industria: {
    origin: [0, 0],
    scene: (
      <>
        <IsoBox at={[0.8, 0.7, 0]} size={[0.6, 0.6, 3.6]} color="#f28c30" />
        <IsoBox at={[0.7, 1.6, 0]} size={[3, 1.8, 1.5]} color="#e9eee9" />
        <IsoBox at={[2.6, 0.6, 0]} size={[1.2, 0.8, 0.8]} color="#5b8fd9" />
      </>
    ),
  },
  energia: {
    origin: [5, 0],
    scene: (
      <>
        <Turbine at={[1.2, 1]} />
        <Turbine at={[3.2, 1.4]} />
        <IsoBox at={[0.8, 2.9, 0]} size={[1.3, 0.9, 0.35]} color="#3f6fb8" />
        <IsoBox at={[2.6, 2.9, 0]} size={[1.3, 0.9, 0.35]} color="#3f6fb8" />
      </>
    ),
  },
  construcao: {
    origin: [0, 5],
    scene: (
      <>
        <IsoBox at={[1, 1.2, 0]} size={[2, 2, 0.8]} color="#e9eee9" />
        <IsoBox at={[1, 1.2, 0.95]} size={[2, 2, 0.8]} color="#e9eee9" />
        <IsoBox at={[1, 1.2, 1.9]} size={[2, 2, 0.8]} color="#f28c30" />
        <IsoBox at={[3.5, 0.8, 0]} size={[0.3, 0.3, 4.2]} color="#f28c30" />
        <IsoBox at={[1.2, 0.8, 4.2]} size={[3.2, 0.3, 0.25]} color="#f28c30" />
      </>
    ),
  },
  infraestrutura: {
    origin: [5, 5],
    scene: (
      <>
        <IsoBox at={[0, 0.5, 0]} size={[4.8, 0.9, 0.06]} color="#5d6b61" />
        <IsoBox at={[0.8, 2.1, 0]} size={[1.7, 0.7, 0.7]} color="#5b8fd9" />
        <IsoBox at={[0.8, 2.1, 0.7]} size={[1.7, 0.7, 0.7]} color="#f28c30" />
        <IsoBox at={[2.8, 2.1, 0]} size={[1.5, 0.7, 0.7]} color="#8fca72" />
        <IsoBox at={[1.2, 3.4, 0]} size={[1.7, 0.7, 0.7]} color="#f28c30" />
      </>
    ),
  },
};

type Props = { active: SegmentChoice | null; className?: string };

/** Miniatura do terreno da abertura: o quadrante do segmento escolhido se destaca. */
export function MiniDiorama({ active, className }: Props) {
  // De trás para a frente, para as peças se sobreporem certo.
  const order: SegmentId[] = ["industria", "energia", "construcao", "infraestrutura"];
  const everything = active === null || active === "nao-sei";
  return (
    <svg
      viewBox="-160 -86 320 280"
      role="img"
      aria-label={
        everything
          ? "Miniatura do terreno com os quatro segmentos"
          : `Miniatura do terreno com ${segments.find((item) => item.id === active)!.name} em destaque`
      }
      className={className}
    >
      {order.map((id) => {
        const { origin, scene } = models[id];
        const [dx, dy] = project(...origin);
        const on = everything || active === id;
        return (
          <g key={id} transform={`translate(${dx} ${dy})`}>
            <g
              className={cn(
                "transition-[translate] duration-500 ease-out-soft",
                on ? "[--fade:0%]" : "[--fade:72%]",
                active === id && "-translate-y-3",
              )}
            >
              <IsoBox at={[0, 0, -1.5]} size={[4.8, 4.8, 0.9]} color="#8a6448" />
              <IsoBox at={[0, 0, -0.6]} size={[4.8, 4.8, 0.6]} color="#8fca72" />
              {scene}
            </g>
          </g>
        );
      })}
    </svg>
  );
}
