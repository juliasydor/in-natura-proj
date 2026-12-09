import { Award, Handshake, HeartHandshake, MessagesSquare, Scale, Sprout } from "lucide-react";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import type { ValueId } from "@/content/types";

const icons: Record<ValueId, typeof Award> = {
  satisfacao: Handshake,
  dialogo: MessagesSquare,
  honestidade: Scale,
  atmosfera: HeartHandshake,
  pertencimento: Sprout,
  reconhecimento: Award,
};

type Props = { id: ValueId; name: string; text: string };

export function ValueCard({ id, name, text }: Props) {
  const Icon = icons[id];
  return (
    <div className="flex h-full gap-5 border-t border-line pt-6">
      <Icon aria-hidden="true" strokeWidth={1.5} className="size-8 shrink-0 text-green-500" />
      <div>
        <Heading as="h4" size="sm">
          {name}
        </Heading>
        <Text className="mt-2">{text}</Text>
      </div>
    </div>
  );
}
