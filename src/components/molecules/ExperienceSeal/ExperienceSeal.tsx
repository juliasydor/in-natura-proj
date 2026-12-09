import { stats } from "@/content/stats";

type Props = { className?: string };

/** Selo de experiência: a folha do logo com os anos do briefing. */
export function ExperienceSeal({ className }: Props) {
  const years = stats.find((stat) => stat.id === "anos")!;
  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label={`Selo: ${years.prefix}${years.value} ${years.label}`}
      className={className}
    >
      <path d="M12 14c74-10 172 18 176 108 0 38-18 66-18 66C76 190 34 112 12 14Z" fill="#8fca72" />
      <path d="M12 14c44 40 104 92 158 174" fill="none" stroke="#7dbb5f" strokeWidth="3" />
      <g fontFamily="var(--font-display)" fill="#12300d" textAnchor="middle" fontWeight="700">
        <text x="112" y="108" fontSize="58" letterSpacing="-2">
          {years.prefix}
          {years.value}
        </text>
        <text x="122" y="134" fontSize="21">
          anos
        </text>
      </g>
    </svg>
  );
}
