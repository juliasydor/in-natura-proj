"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { TerrainPoster } from "@/components/atoms/TerrainPoster";
import { ChapterNav } from "@/components/molecules/ChapterNav";
import { TerrainStage } from "@/components/organisms/TerrainStage";
import { useMediaQuery, WIDE } from "@/hooks/useMediaQuery";
import { canRender3D, readEnv } from "@/lib/device";
import { HEADER_OFFSET, scrollToTarget } from "@/lib/scroll";
import {
  chapterAt,
  mapProgress,
  stepKnots,
  stepProgress,
  storyProgress,
  type Chapter,
  type Knot,
} from "@/lib/story";

const never = () => () => {};
let supported: boolean | undefined;
const supports3D = () => (supported ??= canRender3D(readEnv()));

type Props = { children: ReactNode };

/**
 * Moldura da história no desktop. Com 3D, o palco fica fixo e os blocos `data-story-step`
 * passam ao lado. Sem 3D, imagem e blocos empilhados. No celular e no tablet não há palco:
 * a abertura e os segmentos têm desenho próprio.
 */
export function StoryFrame({ children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const knots = useRef<Knot[]>([]);
  const [chapter, setChapter] = useState<Chapter>("intro");
  const supported3D = useSyncExternalStore(never, supports3D, () => true);
  const wide = useMediaQuery(WIDE, true);
  const is3D = supported3D && wide;

  useEffect(() => {
    const frame = ref.current;
    if (!is3D || !frame) return;

    const measure = () => {
      const view = { start: HEADER_OFFSET, end: window.innerHeight - 24 };
      const panels = [...frame.querySelectorAll<HTMLElement>("[data-story-panel]")];
      knots.current = panels.flatMap((panel) => {
        const step = panel.closest<HTMLElement>("[data-story-step]")!.dataset.storyStep as Chapter;
        if (step === "intro") return [{ scroll: 0, t: 0 }];
        const { top, bottom } = panel.getBoundingClientRect();
        const { scrollY } = window;
        return stepKnots(
          stepProgress[step],
          { top: top + scrollY, bottom: bottom + scrollY },
          view,
        );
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
  }, [is3D]);

  const goTo = (target: Chapter) => {
    const knot = knots.current.find((entry) => entry.t === stepProgress[target]);
    if (knot) scrollToTarget(knot.scroll);
  };

  return (
    <div ref={ref} data-mode={is3D ? "3d" : "static"} className="group/story relative">
      {wide && (
        // `max-lg:hidden` cobre o HTML do servidor, que ainda não sabe a largura da tela.
        <div className="pointer-events-none absolute inset-0 max-lg:hidden">
          {is3D ? (
            <div className="sticky top-0 h-svh">
              <TerrainStage />
              <ChapterNav
                chapter={chapter}
                onGoTo={goTo}
                className="pointer-events-auto absolute top-1/2 right-5 -translate-y-1/2"
              />
            </div>
          ) : (
            <div className="ml-auto h-svh w-[50%] pt-20">
              <TerrainPoster />
            </div>
          )}
        </div>
      )}
      <div className="relative lg:pointer-events-none lg:z-10 lg:**:data-story-panel:pointer-events-auto">
        {children}
      </div>
    </div>
  );
}
