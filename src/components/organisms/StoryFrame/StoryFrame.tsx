"use client";

import type { ReactNode } from "react";
import { TerrainPoster } from "@/components/atoms/TerrainPoster";

type Props = { children: ReactNode };

/** Moldura da história: palco do terreno ao fundo e blocos de texto por cima. */
export function StoryFrame({ children }: Props) {
  return (
    <div data-mode="static" className="group/story relative">
      <div className="pointer-events-none relative h-[46svh] pt-16 lg:absolute lg:top-0 lg:right-0 lg:h-svh lg:w-[58%] lg:pt-20">
        <TerrainPoster />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
