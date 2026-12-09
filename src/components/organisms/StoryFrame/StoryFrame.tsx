"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { TerrainPoster } from "@/components/atoms/TerrainPoster";
import { ChapterNav } from "@/components/molecules/ChapterNav";
import { TerrainStage } from "@/components/organisms/TerrainStage";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";
import { canRender3D, readEnv } from "@/lib/device";
import { scrollToTarget } from "@/lib/scroll";
import {
  chapterAt,
  mapProgress,
  stepProgress,
  storyProgress,
  type Chapter,
  type Knot,
} from "@/lib/story";

const WIDE = "(min-width: 64rem)";
/** Celular deitado: não sobra altura para o palco. A largura mínima evita o teclado virtual. */
const CRAMPED = "(min-width: 36rem) and (max-width: 63.99rem) and (max-height: 30rem)";

const never = () => () => {};
let supported: boolean | undefined;
const supports3D = () => (supported ??= canRender3D(readEnv()));

type Props = { children: ReactNode };

/**
 * Moldura da história. Com 3D, o palco fica fixo e os blocos `data-story-step` passam
 * por cima (por baixo, no celular). Sem 3D, imagem e blocos empilhados.
 */
export function StoryFrame({ children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const knots = useRef<Knot[]>([]);
  const [chapter, setChapter] = useState<Chapter>("intro");
  const supported3D = useSyncExternalStore(never, supports3D, () => true);
  const cramped = useMediaQuery(CRAMPED, false);
  const wide = useMediaQuery(WIDE, true);
  const is3D = supported3D && !cramped;

  useEffect(() => {
    const frame = ref.current;
    if (!is3D || !frame) return;
    // Linha de leitura: meio da tela no desktop; no celular, meio da área abaixo do palco.
    const reading = wide ? 0.5 : 0.74;

    const measure = () => {
      const steps = [...frame.querySelectorAll<HTMLElement>("[data-story-step]")];
      knots.current = steps.map((step, index) => {
        const box = step.getBoundingClientRect();
        const center = box.top + window.scrollY + box.height / 2;
        return {
          scroll: index === 0 ? 0 : Math.max(0, center - window.innerHeight * reading),
          t: stepProgress[step.dataset.storyStep as Chapter],
        };
      });
      update();
    };
    const update = () => {
      storyProgress.target = mapProgress(window.scrollY, knots.current);
      setChapter(chapterAt(storyProgress.target));
    };

    measure();
    storyProgress.current = storyProgress.target;
    const observer = new ResizeObserver(measure);
    observer.observe(frame);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [is3D, wide]);

  const goTo = (target: Chapter) => {
    const knot = knots.current.find((entry) => entry.t === stepProgress[target]);
    if (knot) scrollToTarget(knot.scroll);
  };

  return (
    <div ref={ref} data-mode={is3D ? "3d" : "static"} className="group/story relative">
      {is3D ? (
        <div className="pointer-events-none absolute inset-0 z-10 lg:z-0">
          <div className="sticky top-0 h-[48svh] bg-white before:absolute before:inset-x-0 before:bottom-0 before:z-1 before:h-16 before:bg-linear-to-t before:from-white before:to-transparent after:absolute after:inset-x-0 after:top-full after:h-8 after:bg-linear-to-b after:from-white after:to-transparent lg:h-svh lg:bg-transparent lg:before:hidden lg:after:hidden">
            <TerrainStage compact={!wide} />
            {/* Névoa atrás do texto dos capítulos, quando a câmera chega perto do terreno. */}
            <div
              className={cn(
                "absolute inset-y-0 left-0 hidden w-[56%] bg-linear-to-r from-white from-74% to-transparent transition-opacity duration-700 lg:block",
                chapter === "intro" || chapter === "final" ? "opacity-0" : "opacity-100",
              )}
            />
            <ChapterNav
              chapter={chapter}
              onGoTo={goTo}
              className="pointer-events-auto absolute top-1/2 right-5 hidden -translate-y-1/2 lg:block"
            />
          </div>
        </div>
      ) : (
        <div className="pointer-events-none h-[46svh] pt-16 lg:absolute lg:top-0 lg:right-0 lg:h-svh lg:w-[58%] lg:pt-20">
          <TerrainPoster />
        </div>
      )}
      <div className="relative lg:pointer-events-none lg:z-10 lg:**:data-story-panel:pointer-events-auto">
        {children}
      </div>
    </div>
  );
}
