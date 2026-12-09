import type { CSSProperties, KeyboardEventHandler, Ref } from "react";
import { SegmentScene } from "@/components/atoms/SegmentScene";
import type { Segment, SegmentId } from "@/content/types";

type Tone = { fill: string; art: string; base: string };

/** Uma cor do logo por segmento: forte no escolhido, clara nos outros. */
const tones: Record<SegmentId, { on: Tone & { text: string }; off: Tone }> = {
  infraestrutura: {
    on: { fill: "#3f6fb8", art: "#fff", base: "#33488c", text: "#fff" },
    off: { fill: "#e1ebf8", art: "#3f6fb8", base: "#b5cdec" },
  },
  energia: {
    on: { fill: "#f28c30", art: "#fff", base: "#db741a", text: "#14201a" },
    off: { fill: "#fde8d3", art: "#db741a", base: "#f8c595" },
  },
  industria: {
    on: { fill: "#4a3527", art: "#fff", base: "#2b1e15", text: "#fff" },
    off: { fill: "#f0e7e0", art: "#8a6448", base: "#d3bdad" },
  },
  construcao: {
    on: { fill: "#2f641d", art: "#fff", base: "#12300d", text: "#fff" },
    off: { fill: "#dcefd2", art: "#4f9a2f", base: "#a9d693" },
  },
};

type Props = {
  segment: Segment;
  selected: boolean;
  onSelect: () => void;
  onKeyDown: KeyboardEventHandler<HTMLButtonElement>;
  ref?: Ref<HTMLButtonElement>;
};

export function SegmentTile({ segment: { id, name }, selected, onSelect, onKeyDown, ref }: Props) {
  const { fill, art, base } = tones[id][selected ? "on" : "off"];
  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      id={`aba-${id}`}
      aria-selected={selected}
      aria-controls={`segmento-${id}`}
      tabIndex={selected ? 0 : -1}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      style={
        {
          backgroundColor: fill,
          color: selected ? tones[id].on.text : undefined,
          "--base": base,
        } as CSSProperties
      }
      className="relative overflow-hidden rounded-[1.25rem] text-left text-green-900 transition-[background-color,color] duration-500 focus-visible:rounded-[1.25rem]"
    >
      <span
        className="absolute inset-x-0 bottom-0 h-[58%] transition-colors duration-500"
        style={{ color: art }}
      >
        <SegmentScene id={id} className="size-full" />
      </span>
      <span className="absolute inset-x-3 top-3.5 font-display text-[clamp(0.9375rem,4.6vw,1.125rem)] leading-[1.15] font-semibold tracking-[-0.015em] sm:inset-x-4 sm:text-[1.35rem]">
        {name}
      </span>
    </button>
  );
}
