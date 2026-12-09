import { cn } from "@/lib/cn";

type Option<T extends string> = { id: T; label: string };

type Props<T extends string> = {
  label: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
};

/** Filtro de escolha única usado em Serviços (segmento) e no Blog (categoria). */
export function SegmentFilter<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
}: Props<T>) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
          className="min-h-11 rounded-full border border-green-700/30 bg-white px-4 font-display font-medium text-green-900 transition-colors duration-200 hover:border-green-700 hover:bg-green-50 focus-visible:rounded-full aria-pressed:border-green-700 aria-pressed:bg-green-700 aria-pressed:text-white"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
