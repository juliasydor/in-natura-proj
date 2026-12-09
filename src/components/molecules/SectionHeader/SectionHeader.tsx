import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { cn } from "@/lib/cn";

type Props = { id: string; title: string; text?: string; inverted?: boolean; className?: string };

export function SectionHeader({ id, title, text, inverted, className }: Props) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <Heading id={id} className={inverted ? "text-white" : undefined}>
        {title}
      </Heading>
      {text && (
        <Text size="lg" className={cn("mt-4 max-w-[56ch]", inverted && "text-white/80")}>
          {text}
        </Text>
      )}
    </div>
  );
}
