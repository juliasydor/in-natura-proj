import { ChevronDown } from "lucide-react";
import { LegendSwatch } from "@/components/atoms/LegendSwatch";
import type { ServiceId } from "@/content/types";
import { cn } from "@/lib/cn";

type Props = {
  id: ServiceId;
  name: string;
  summary: string;
  count: number;
  open: boolean;
  onSelect: (button: HTMLButtonElement) => void;
};

export function ServiceListItem({ id, name, summary, count, open, onSelect }: Props) {
  return (
    <h3 className="border-t border-line">
      <button
        type="button"
        id={`servico-${id}`}
        aria-expanded={open}
        aria-controls={`painel-${id}`}
        onClick={(event) => onSelect(event.currentTarget)}
        className={cn(
          "group flex w-full items-center gap-4 py-4 text-left transition-colors duration-200 lg:rounded-l-2xl lg:pr-6 lg:pl-4",
          open ? "lg:bg-green-50" : "hover:bg-green-50/60",
        )}
      >
        <LegendSwatch id={id} />
        <span className="flex-1">
          <span className="block font-display text-[1.2rem] leading-tight font-semibold tracking-[-0.015em] text-green-900">
            {name}
          </span>
          <span className="mt-1 block text-[0.98rem] leading-snug text-muted">{summary}</span>
        </span>
        <span className="font-mono text-sm text-green-700">
          {count}
          <span className="sr-only"> itens</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-5 shrink-0 text-green-700 transition-transform duration-300 lg:hidden",
            open && "rotate-180",
          )}
        />
      </button>
    </h3>
  );
}
