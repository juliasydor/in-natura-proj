import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  name: string;
  value: string;
  checked: boolean;
  onSelect: () => void;
  children: ReactNode;
  className?: string;
};

/** Opção de escolha única: rádio nativo com o cartão inteiro clicável. */
export function OptionCard({ name, value, checked, onSelect, children, className }: Props) {
  return (
    <label
      className={cn(
        "flex min-h-14 cursor-pointer items-center gap-3.5 rounded-2xl border border-line bg-white px-4 py-3 leading-snug text-ink transition-colors duration-200",
        "hover:border-green-700/50 hover:bg-green-50/60",
        "has-checked:border-green-700 has-checked:bg-green-50 has-checked:inset-ring has-checked:inset-ring-green-700",
        "has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-(color:--focus-ring)",
        className,
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onSelect}
        className="size-5 shrink-0 cursor-pointer accent-green-700 outline-none"
      />
      <span>{children}</span>
    </label>
  );
}
