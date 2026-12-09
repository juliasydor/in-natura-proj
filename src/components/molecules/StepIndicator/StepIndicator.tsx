import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Step } from "@/store/simulator";

const labels = ["Segmento", "Necessidade", "Serviços", "Contato"];

type Props = { step: Step; onGoTo: (step: Step) => void };

/** Os quatro passos. Os já concluídos são clicáveis para voltar. */
export function StepIndicator({ step, onGoTo }: Props) {
  return (
    <ol aria-label="Passos da simulação" className="grid grid-cols-4 gap-2 sm:gap-3">
      {labels.map((label, index) => {
        const number = (index + 1) as Step;
        const done = step > number;
        const current = step === number;
        return (
          <li key={label} aria-current={current ? "step" : undefined}>
            <button
              type="button"
              disabled={!done}
              onClick={() => onGoTo(number)}
              aria-label={done ? `Voltar para ${label}` : `Passo ${number}, ${label}`}
              className="group flex w-full flex-col gap-2.5 text-left disabled:cursor-default"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-full overflow-hidden rounded-full bg-line"
              >
                <span
                  className={cn(
                    "block h-full origin-left rounded-full bg-green-500 transition-transform duration-500 ease-out-soft",
                    done ? "scale-x-100" : current ? "scale-x-50" : "scale-x-0",
                  )}
                />
              </span>
              <span
                className={cn(
                  "flex items-center gap-1.5 min-h-6 font-display text-[0.95rem] leading-tight font-medium whitespace-nowrap",
                  current ? "text-green-900" : done ? "text-green-700" : "text-muted",
                  done && "group-hover:underline group-hover:underline-offset-4",
                  !current && "max-sm:invisible",
                )}
              >
                {done && <Check aria-hidden="true" className="size-4 max-sm:hidden" />}
                {label}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
