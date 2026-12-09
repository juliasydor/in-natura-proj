"use client";

import { OptionCard } from "@/components/molecules/OptionCard";
import { StepActions } from "@/components/molecules/StepActions";
import { segments } from "@/content/segments";
import type { SegmentChoice } from "@/lib/recommend";
import { useSimulator } from "@/store/simulator";

const choices: { id: SegmentChoice; label: string }[] = [
  ...segments.map(({ id, name }) => ({ id, label: name })),
  { id: "nao-sei", label: "Ainda não sei" },
];

export function StepSegment() {
  const { segment, setSegment, goTo } = useSimulator();
  return (
    <>
      <fieldset>
        <legend className="sr-only">Segmento do projeto</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {choices.map(({ id, label }) => (
            <OptionCard
              key={id}
              name="segmento"
              value={id}
              checked={segment === id}
              onSelect={() => setSegment(id)}
              className="min-h-16 font-display text-sub font-semibold text-green-900"
            >
              {label}
            </OptionCard>
          ))}
        </div>
      </fieldset>
      <StepActions onNext={() => goTo(2)} disabled={!segment} />
    </>
  );
}
