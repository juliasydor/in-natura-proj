"use client";

import { useState } from "react";
import { Input } from "@/components/atoms/Input";
import { Textarea } from "@/components/atoms/Textarea";
import { FormField } from "@/components/molecules/FormField";
import { OptionCard } from "@/components/molecules/OptionCard";
import { StepActions } from "@/components/molecules/StepActions";
import { deadlines, needs } from "@/content/simulator";
import { useSimulator } from "@/store/simulator";

export function StepNeed() {
  const { need, needText, city, deadline, setNeed, setDetails, goTo } = useSimulator();
  const [touched, setTouched] = useState(false);
  const missingText = need === "outra" && !needText.trim();

  const next = () => {
    setTouched(true);
    if (!missingText) goTo(3);
  };

  return (
    <>
      <fieldset>
        <legend className="sr-only">Necessidade do projeto</legend>
        <div className="grid gap-2.5">
          {needs.map(({ id, label }) => (
            <OptionCard
              key={id}
              name="necessidade"
              value={id}
              checked={need === id}
              onSelect={() => setNeed(id)}
            >
              {label}
            </OptionCard>
          ))}
        </div>
      </fieldset>
      {need === "outra" && (
        <FormField
          label="Descreva sua necessidade"
          error={touched && missingText ? "Descreva em poucas palavras o que você precisa." : ""}
          className="mt-5"
        >
          {(control) => (
            <Textarea
              {...control}
              rows={3}
              value={needText}
              onChange={(event) => setDetails({ needText: event.target.value })}
            />
          )}
        </FormField>
      )}
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <FormField label="Cidade e estado" optional>
          {(control) => (
            <Input
              {...control}
              autoComplete="address-level2"
              placeholder="Curitiba, PR"
              value={city}
              onChange={(event) => setDetails({ city: event.target.value })}
            />
          )}
        </FormField>
        <fieldset>
          <legend className="mb-1.5 font-medium text-ink">
            Prazo <span className="font-normal text-muted">(opcional)</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {deadlines.map(({ id, label }) => (
              <OptionCard
                key={id}
                name="prazo"
                value={id}
                checked={deadline === id}
                onSelect={() => setDetails({ deadline: id })}
                className="min-h-12 gap-2.5 rounded-xl px-3 py-2"
              >
                {label}
              </OptionCard>
            ))}
          </div>
        </fieldset>
      </div>
      <StepActions onBack={() => goTo(1)} onNext={next} disabled={!need} />
    </>
  );
}
