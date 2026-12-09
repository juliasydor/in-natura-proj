import { Chip } from "@/components/atoms/Chip";
import { Eyebrow } from "@/components/atoms/Eyebrow";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { SegmentActions } from "@/components/molecules/SegmentActions";
import { itemLabel } from "@/content/services";
import type { Segment } from "@/content/types";

type Props = {
  segment: Segment;
  /** Posição na sequência da abertura, quando os segmentos aparecem em ordem. */
  position?: { index: number; total: number };
};

const pad = (value: number) => String(value).padStart(2, "0");

export function ChapterPanel({ segment, position }: Props) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        {position && (
          <Eyebrow className="mb-2">
            {pad(position.index + 1)} / {pad(position.total)}
          </Eyebrow>
        )}
        <Heading as="h3">{segment.name}</Heading>
      </div>
      {segment.paragraphs.map((paragraph) => (
        <Text key={paragraph}>{paragraph}</Text>
      ))}
      <ul aria-label={`Serviços para ${segment.name}`} className="flex flex-wrap gap-1.5">
        {segment.highlights.map((id) => (
          <li key={id}>
            <Chip>{itemLabel(id)}</Chip>
          </li>
        ))}
      </ul>
      <SegmentActions id={segment.id} name={segment.name} />
    </div>
  );
}
