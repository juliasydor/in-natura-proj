import { Heading } from "@/components/atoms/Heading";
import { cn } from "@/lib/cn";

type Props = { title: string; text: string; emphasis?: boolean };

export function PrincipleCard({ title, text, emphasis }: Props) {
  return (
    <div
      className={cn(
        "flex h-full flex-col justify-between gap-10 rounded-3xl p-7 sm:p-9",
        emphasis ? "bg-green-700 text-white" : "bg-green-50 text-green-900",
      )}
    >
      <Heading as="h3" size="sm" className={emphasis ? "text-white" : undefined}>
        {title}
      </Heading>
      <p
        className={cn(
          "text-pretty",
          emphasis
            ? "font-display text-[clamp(1.6rem,1.2rem+1.5vw,2.5rem)] leading-[1.12] font-medium tracking-[-0.025em]"
            : "text-[1.125rem] leading-[1.55]",
        )}
      >
        {text}
      </p>
    </div>
  );
}
