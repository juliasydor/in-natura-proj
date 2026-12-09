"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ChapterPanel } from "@/components/molecules/ChapterPanel";
import { SegmentTile } from "@/components/molecules/SegmentTile";
import { segments } from "@/content/segments";
import { cn } from "@/lib/cn";

type Props = { labelledBy: string; className?: string };

const steps: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };

/** Segmentos no celular e no tablet: quatro blocos, e só o texto do que foi escolhido. */
export function SegmentPicker({ labelledBy, className }: Props) {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (event: KeyboardEvent) => {
    const step = steps[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + segments.length) % segments.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  // O bloco escolhido cresce e os vizinhos cedem espaço.
  const track = (first: boolean) => (first ? "1.22fr 1fr" : "1fr 1.22fr");

  return (
    <div className={className}>
      <noscript>
        <style>{"[data-segment-panel]{display:block!important}"}</style>
      </noscript>
      <div
        role="tablist"
        aria-labelledby={labelledBy}
        style={{
          gridTemplateColumns: track(index % 2 === 0),
          gridTemplateRows: track(index < 2),
        }}
        className="grid h-[19.5rem] gap-2 transition-[grid-template-columns,grid-template-rows] duration-500 ease-out-soft sm:h-[25rem] sm:gap-3"
      >
        {segments.map((segment, position) => (
          <SegmentTile
            key={segment.id}
            ref={(element) => {
              tabs.current[position] = element;
            }}
            segment={segment}
            selected={position === index}
            onSelect={() => setIndex(position)}
            onKeyDown={move}
          />
        ))}
      </div>
      {segments.map((segment, position) => (
        <div
          key={segment.id}
          role="tabpanel"
          id={`segmento-${segment.id}`}
          aria-labelledby={`aba-${segment.id}`}
          data-segment-panel
          // Classe, e não o atributo `hidden`: o do Tailwind é `!important` e venceria o `noscript`.
          className={cn(
            "pt-8",
            position === index ? "animate-[surgir_.4s_var(--ease-out-soft)]" : "hidden",
          )}
        >
          <ChapterPanel segment={segment} />
        </div>
      ))}
    </div>
  );
}
