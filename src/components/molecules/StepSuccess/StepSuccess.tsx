"use client";

import { Button } from "@/components/atoms/Button";
import { WhatsAppIcon } from "@/components/atoms/WhatsAppIcon";
import { LeadSummary } from "@/components/molecules/LeadSummary";
import { leadMessage, whatsappLink } from "@/lib/whatsapp";
import { useSimulator } from "@/store/simulator";

export function StepSuccess() {
  const { segment, need, needText, city, deadline, itemIds, reset } = useSimulator();
  if (!segment || !need) return null;
  const message = leadMessage({ segment, need, needText, city, deadline, itemIds });
  return (
    <>
      <LeadSummary />
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button variant="whatsapp" size="lg" href={whatsappLink(message)} external>
          <WhatsAppIcon className="size-6" />
          Falar agora no WhatsApp
        </Button>
        <Button variant="ghost" size="lg" onClick={reset}>
          Fazer outra simulação
        </Button>
      </div>
    </>
  );
}
