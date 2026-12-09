"use client";

import { Check, ChevronDown, Plus } from "lucide-react";
import { Checkbox } from "@/components/atoms/Checkbox";
import { Text } from "@/components/atoms/Text";
import { StepActions } from "@/components/molecules/StepActions";
import { itemLabel, services } from "@/content/services";
import { needs } from "@/content/simulator";
import { recommend } from "@/lib/recommend";
import { useSimulator } from "@/store/simulator";

const summaryClasses =
  "flex min-h-12 items-center justify-between gap-4 py-2 font-display font-semibold text-green-900 [&::-webkit-details-marker]:hidden";

export function StepServices() {
  const { segment, need, itemIds, toggleItem, goTo } = useSimulator();
  const current = needs.find((entry) => entry.id === need)!;
  const recommended = recommend(segment!, need!);
  // O que a pessoa desmarcou continua à vista, para poder voltar atrás.
  const chips = [...new Set([...recommended, ...itemIds])];

  return (
    <>
      <Text>{current.reason}</Text>
      {chips.length > 0 && (
        <ul aria-label="Serviços selecionados" className="mt-5 flex flex-wrap gap-2">
          {chips.map((id) => {
            const on = itemIds.includes(id);
            const Icon = on ? Check : Plus;
            return (
              <li key={id}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleItem(id)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-green-700/30 bg-white px-3.5 py-2 text-left leading-snug font-medium text-green-900 transition-colors duration-200 hover:border-green-700 aria-pressed:border-green-700 aria-pressed:bg-green-100"
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0 text-green-700" />
                  {itemLabel(id)}
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <details className="group/catalogo mt-6 border-y border-line" open={need === "outra"}>
        <summary className={summaryClasses}>
          Incluir outros serviços
          <ChevronDown
            aria-hidden="true"
            className="size-5 text-green-700 transition-transform group-open/catalogo:rotate-180"
          />
        </summary>
        <div className="pb-3">
          {services.map((service) => {
            const items = service.groups.flatMap((group) => group.items);
            const marked = items.filter((item) => itemIds.includes(item.id)).length;
            return (
              <details
                key={service.id}
                name="catalogo"
                className="group/servico border-t border-line"
              >
                <summary className={summaryClasses}>
                  <span className="font-medium">{service.name}</span>
                  <span className="flex items-center gap-3 font-mono text-label font-normal text-green-700">
                    {marked > 0 && `${marked} de ${items.length}`}
                    <ChevronDown
                      aria-hidden="true"
                      className="size-5 transition-transform group-open/servico:rotate-180"
                    />
                  </span>
                </summary>
                <ul className="grid gap-x-6 pb-4 sm:grid-cols-2">
                  {items.map((item) => (
                    <li key={item.id}>
                      <Checkbox
                        label={item.label}
                        checked={itemIds.includes(item.id)}
                        onChange={() => toggleItem(item.id)}
                        className="py-2.5"
                      />
                    </li>
                  ))}
                </ul>
              </details>
            );
          })}
        </div>
      </details>
      <StepActions onBack={() => goTo(2)} onNext={() => goTo(4)} />
    </>
  );
}
