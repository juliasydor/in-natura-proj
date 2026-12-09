import type { Ref } from "react";
import { cn } from "@/lib/cn";

type Props = { children: string; highlight?: boolean; ref?: Ref<HTMLDivElement> };

/**
 * Pílula com linha-guia até o ponto do terreno. O `LabelProjector` move o elemento,
 * liga `data-visible` e ajusta `--stem`. Decorativa: o texto já está no painel do capítulo.
 */
export function SceneLabel({ children, highlight, ref }: Props) {
  return (
    <div
      ref={ref}
      data-scene-label
      className="group/label absolute top-0 left-0 will-change-[translate]"
    >
      <div className="absolute bottom-0 left-0 flex origin-bottom -translate-x-1/2 scale-75 flex-col items-center opacity-0 transition-[opacity,scale] duration-500 ease-out-soft group-data-[visible=true]/label:scale-100 group-data-[visible=true]/label:opacity-100">
        <span
          className={cn(
            "rounded-full border-2 bg-white px-2.5 py-1 font-mono text-[0.8125rem] lg:px-3 lg:text-sm leading-snug whitespace-nowrap text-green-900 xl:text-base",
            highlight ? "border-orange-500" : "border-green-500",
          )}
        >
          {children}
        </span>
        <span className={cn("h-(--stem) w-0.5", highlight ? "bg-orange-500" : "bg-green-500")} />
        <span
          className={cn(
            "-mt-0.5 size-2 rounded-full",
            highlight ? "bg-orange-500" : "bg-green-500",
          )}
        />
      </div>
    </div>
  );
}
