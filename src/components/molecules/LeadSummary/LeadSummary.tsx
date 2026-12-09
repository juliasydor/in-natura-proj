"use client";

import type { ReactNode } from "react";
import { useFormContext } from "react-hook-form";
import { Chip } from "@/components/atoms/Chip";
import { itemLabel } from "@/content/services";
import type { LeadContact } from "@/lib/schemas";
import { deadlineLabel, needLabel, segmentLabel } from "@/lib/whatsapp";
import { useSimulator, type Step } from "@/store/simulator";

type BlockProps = { title: string; onEdit?: () => void; children: ReactNode };

function Block({ title, onEdit, children }: BlockProps) {
  return (
    <div className="flex items-start justify-between gap-5 border-t border-line py-4">
      <div className="min-w-0">
        <dt className="text-[0.95rem] text-muted">{title}</dt>
        <dd className="mt-0.5 font-medium break-words text-ink">{children}</dd>
      </div>
      {onEdit && (
        <button
          type="button"
          onClick={onEdit}
          aria-label={`Editar ${title.toLowerCase()}`}
          className="min-h-11 shrink-0 px-1 font-display font-medium text-green-700 underline decoration-1 underline-offset-4"
        >
          Editar
        </button>
      )}
    </div>
  );
}

type Props = { editable?: boolean };

/** Resumo da solicitação. Com `editable`, cada bloco volta ao seu passo. */
export function LeadSummary({ editable }: Props) {
  const { segment, need, needText, city, deadline, itemIds, goTo } = useSimulator();
  const { getValues } = useFormContext<LeadContact>();
  if (!segment || !need) return null;
  const contact = getValues();
  const edit = (step: Step) => (editable ? () => goTo(step) : undefined);
  const details = [city.trim(), deadlineLabel(deadline)].filter(Boolean).join(", ");

  return (
    <dl className="border-b border-line">
      <Block title="Segmento" onEdit={edit(1)}>
        {segmentLabel(segment)}
      </Block>
      <Block title="Necessidade" onEdit={edit(2)}>
        {needLabel({ need, needText })}
        {details && <span className="block font-normal text-muted">{details}</span>}
      </Block>
      <Block title="Serviços" onEdit={edit(3)}>
        {itemIds.length > 0 ? (
          <span className="mt-1 flex flex-wrap gap-1.5">
            {itemIds.map((id) => (
              <Chip key={id}>{itemLabel(id)}</Chip>
            ))}
          </span>
        ) : (
          "A definir com a equipe"
        )}
      </Block>
      <Block title="Contato" onEdit={edit(4)}>
        {contact.name}, {contact.company}
        <span className="block font-normal text-muted">
          {contact.email}
          <br />
          {contact.phone}
        </span>
        {contact.message && (
          <span className="mt-1 block font-normal text-muted">{contact.message}</span>
        )}
      </Block>
    </dl>
  );
}
