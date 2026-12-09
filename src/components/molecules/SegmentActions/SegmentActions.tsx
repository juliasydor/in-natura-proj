"use client";

import { Button } from "@/components/atoms/Button";
import type { SegmentId } from "@/content/types";
import { useServicesFilter } from "@/store/services-filter";
import { useSimulator } from "@/store/simulator";

type Props = { id: SegmentId; name: string };

export function SegmentActions({ id, name }: Props) {
  const startWithSegment = useSimulator((state) => state.startWithSegment);
  const filterServices = useServicesFilter((state) => state.setSegment);
  return (
    <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <Button variant="quote" href="#simulador" onClick={() => startWithSegment(id)}>
        <span>
          Simular orçamento<span className="max-sm:sr-only"> para {name}</span>
        </span>
      </Button>
      <Button
        variant="outline"
        href="#servicos"
        aria-label={`Ver serviços de ${name}`}
        onClick={() => filterServices(id)}
      >
        Ver serviços
      </Button>
    </div>
  );
}
