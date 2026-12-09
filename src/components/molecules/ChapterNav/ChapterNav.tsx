import { segments } from "@/content/segments";
import { cn } from "@/lib/cn";
import type { Chapter } from "@/lib/story";

type Props = { chapter: Chapter; onGoTo: (chapter: Chapter) => void; className?: string };

/** Trilha vertical dos quatro segmentos, para pular entre eles. */
export function ChapterNav({ chapter, onGoTo, className }: Props) {
  return (
    <nav aria-label="Segmentos" className={className}>
      <ul className="flex flex-col items-end">
        {segments.map(({ id, name }) => {
          const current = chapter === id;
          return (
            <li key={id}>
              <button
                type="button"
                aria-current={current ? "true" : undefined}
                onClick={() => onGoTo(id)}
                className="group flex min-h-11 items-center gap-3 font-display text-[0.95rem] font-medium text-green-900"
              >
                <span
                  className={cn(
                    "rounded-md bg-white/90 px-2 py-0.5 transition-opacity duration-300",
                    !current && "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
                  )}
                >
                  {name}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "w-1.5 rounded-full transition-[height,background-color] duration-500 ease-out-soft",
                    current ? "h-9 bg-orange-500" : "h-5 bg-green-700/30 group-hover:bg-green-700",
                  )}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
