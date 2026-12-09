import { cn } from "@/lib/cn";

type Props = { className?: string; flip?: boolean };

/** Perfil de terreno que separa duas faixas da página. Cor herdada de `currentColor`. */
export function StrataEdge({ className, flip }: Props) {
  return (
    <svg
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("block h-10 w-full sm:h-16", flip && "-scale-x-100", className)}
    >
      <path
        fill="currentColor"
        d="M0 46c120-26 210-30 330-14s190 38 320 30 190-46 330-50 230 34 320 38 100-8 140-14v46H0Z"
      />
    </svg>
  );
}
