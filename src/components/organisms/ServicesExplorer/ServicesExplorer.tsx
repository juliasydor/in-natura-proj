"use client";

import { useMemo } from "react";
import { Container } from "@/components/atoms/Container";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { SegmentFilter } from "@/components/molecules/SegmentFilter";
import { ServiceRow } from "@/components/molecules/ServiceRow";
import { headings } from "@/content/home";
import { segments } from "@/content/segments";
import { servicesFor } from "@/lib/services";
import { useServicesFilter, type ServicesFilter } from "@/store/services-filter";
import { useSimulator } from "@/store/simulator";

const options: { id: ServicesFilter; label: string }[] = [
  { id: "todos", label: "Todos" },
  ...segments.map(({ id, name }) => ({ id, label: name })),
];

/** Título e filtro de um lado; do outro, um cartão com os serviços que abrem no "+". */
export function ServicesExplorer() {
  const { segment, setSegment } = useServicesFilter();
  const startWithSegment = useSimulator((state) => state.startWithSegment);
  const visible = useMemo(() => servicesFor(segment), [segment]);

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-titulo"
      className="bg-green-50 py-20 sm:py-28 lg:py-32"
    >
      <Container className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16 xl:gap-24">
        <div className="max-lg:contents lg:sticky lg:top-32 lg:self-start">
          <div>
            <SectionHeader id="servicos-titulo" {...headings.services} />
            <SegmentFilter
              label="Filtrar serviços por segmento"
              options={options}
              value={segment}
              onChange={setSegment}
              className="mt-8"
            />
          </div>
          <p className="text-small text-muted max-lg:order-last lg:mt-8">
            Não encontrou o que precisa?{" "}
            <a
              href="#contato"
              className="inline-block font-semibold text-green-700 underline decoration-green-500/60 decoration-1 underline-offset-4 hover:decoration-green-700"
            >
              Fale com a In Natura
            </a>
          </p>
        </div>
        <ul className="relative self-start rounded-2xl bg-white px-5 py-3 shadow-[0_30px_70px_-30px_rgb(18_48_13/0.28)] before:absolute before:top-0 before:left-5 before:h-1 before:w-16 before:bg-orange-500 sm:px-10 sm:before:left-10">
          {visible.map((service) => (
            <li key={service.id} className="border-t border-line first:border-t-0">
              <ServiceRow
                service={service}
                onQuote={() => segment !== "todos" && startWithSegment(segment)}
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
