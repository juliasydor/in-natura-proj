"use client";

import { LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { Button } from "@/components/atoms/Button";
import { LeadSummary } from "@/components/molecules/LeadSummary";
import { submitLead } from "@/lib/leads/submitLead";
import type { LeadContact } from "@/lib/schemas";
import { useSimulator } from "@/store/simulator";

export function StepSummary() {
  const goTo = useSimulator((state) => state.goTo);
  const { getValues } = useFormContext<LeadContact>();
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  const send = async () => {
    const { segment, need, needText, city, deadline, itemIds } = useSimulator.getState();
    if (!segment || !need) return;
    setStatus("sending");
    try {
      await submitLead({
        source: "simulador",
        request: { segment, need, needText, city, deadline, itemIds },
        contact: getValues(),
      });
      // Se a pessoa saiu do resumo durante o envio, não a tiramos de onde está.
      if (useSimulator.getState().step === 5) goTo(6);
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <LeadSummary editable={status !== "sending"} />
      {status === "error" && (
        <p role="alert" className="mt-5 font-medium text-[#b3261e]">
          A solicitação não foi enviada. Confira sua conexão e tente de novo.
        </p>
      )}
      <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button variant="ghost" onClick={() => goTo(4)} disabled={status === "sending"}>
          Voltar
        </Button>
        <Button variant="quote" size="lg" onClick={send} disabled={status === "sending"}>
          {status === "sending" && (
            <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
          )}
          {status === "sending" ? "Enviando solicitação" : "Enviar solicitação"}
        </Button>
      </div>
    </>
  );
}
