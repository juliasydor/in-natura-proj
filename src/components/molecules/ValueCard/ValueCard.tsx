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
    <div className="h-full rounded-3xl bg-white p-7 sm:p-9">
      <Icon aria-hidden="true" strokeWidth={1.75} className="size-14 text-orange-500" />
      <Heading as="h4" size="md" className="mt-7">
        {name}
      </Heading>
      <Text className="mt-3">{text}</Text>
    </div>
  );
}
