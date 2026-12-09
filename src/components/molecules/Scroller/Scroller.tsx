"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  /** Nome da lista para leitores de tela. */
  label: string;
  header: ReactNode;
  /** Itens <li>. */
  children: ReactNode;
  listClassName?: string;
  buttonClassName?: string;
};

/** Faixa horizontal: rola com dedo, trackpad, teclado, setas ou arrastando com o mouse. */
export function Scroller({ label, header, children, listClassName, buttonClassName }: Props) {
  const listRef = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    setEdge({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const move = (direction: 1 | -1) => {
    const el = listRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el?.scrollBy({
      left: direction * el.clientWidth * 0.75,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft, moved: false };
  };
  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const state = drag.current;
    if (!state) return;
    const delta = event.clientX - state.x;
    if (!state.moved && Math.abs(delta) < 6) return;
    if (!state.moved) {
      state.moved = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.style.scrollSnapType = "none";
    }
    event.currentTarget.scrollLeft = state.left - delta;
  };
  const onPointerEnd = (event: PointerEvent<HTMLUListElement>) => {
    event.currentTarget.style.scrollSnapType = "";
    // O clique dispara logo depois do pointerup: só então esquecemos o arraste.
    setTimeout(() => (drag.current = null), 0);
  };

  const button = cn(
    "grid size-12 place-items-center rounded-full border border-green-700/35 text-green-700 transition-colors hover:bg-green-50 focus-visible:rounded-full disabled:opacity-35",
    buttonClassName,
  );

  return (
    <div>
      <div className="flex items-end justify-between gap-6">
        {header}
        <div className="hidden shrink-0 gap-2 sm:flex">
          <button
            type="button"
            aria-label="Anteriores"
            disabled={edge.start}
            onClick={() => move(-1)}
            className={button}
          >
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Próximos"
            disabled={edge.end}
            onClick={() => move(1)}
            className={button}
          >
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
      <ul
        ref={listRef}
        aria-label={label}
        tabIndex={0}
        onScroll={update}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onPointerLeave={(event) => !drag.current?.moved && onPointerEnd(event)}
        onClickCapture={(event) => {
          if (drag.current?.moved) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        onDragStart={(event) => event.preventDefault()}
        className={cn(
          "no-scrollbar flex cursor-grab snap-x snap-proximity overflow-x-auto select-none active:cursor-grabbing",
          "-ml-5 scroll-px-5 px-5 sm:-ml-8 sm:scroll-px-8 sm:px-8 lg:-ml-12 lg:scroll-px-12 lg:px-12",
          // À direita, vai até a borda da janela.
          "-mr-[calc((100vw-100%)/2)]",
          listClassName,
        )}
      >
        {children}
      </ul>
    </div>
  );
}
