"use client";

import { useMemo, useState } from "react";
import { Container } from "@/components/atoms/Container";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { SegmentFilter } from "@/components/molecules/SegmentFilter";
import { ServiceDetail } from "@/components/molecules/ServiceDetail";
import { ServiceListItem } from "@/components/molecules/ServiceListItem";
import { headings } from "@/content/home";
import { segments } from "@/content/segments";
import { services } from "@/content/services";
import type { ServiceId } from "@/content/types";
import { HEADER_OFFSET, scrollToTarget } from "@/lib/scroll";
import { useServicesFilter, type ServicesFilter } from "@/store/services-filter";
import { useSimulator } from "@/store/simulator";

const options: { id: ServicesFilter; label: string }[] = [
  { id: "todos", label: "Todos" },
  ...segments.map(({ id, name }) => ({ id, label: name })),
];

const countItems = (service: (typeof services)[number]) =>
  service.groups.reduce((total, group) => total + group.items.length, 0);

/** Só os subitens do segmento; serviços que ficam sem nenhum saem da lista. */
function filterServices(filter: ServicesFilter) {
  if (filter === "todos") return services;
  return services
    .map((service) => ({
      ...service,
      groups: service.groups
        .map((group) => ({
          ...group,
          items: group.items.filter((item) => item.segments.includes(filter)),
        }))
        .filter((group) => group.items.length > 0),
    }))
    .filter((service) => service.groups.length > 0);
}

/** Uma marcação para dois formatos: acordeão no celular, lista e detalhe no desktop. */
export function ServicesExplorer() {
  const { segment, setSegment } = useServicesFilter();
  const startWithSegment = useSimulator((state) => state.startWithSegment);
  const [selected, setSelected] = useState<ServiceId>(services[0].id);
  const [collapsed, setCollapsed] = useState(false);

  const visible = useMemo(() => filterServices(segment), [segment]);
  const active = visible.some((service) => service.id === selected) ? selected : visible[0].id;

  const select = (id: ServiceId, button: HTMLButtonElement) => {
    const wide = window.matchMedia("(min-width: 64rem)").matches;
    setCollapsed(!wide && id === active && !collapsed);
    setSelected(id);
    // No acordeão, fechar o item de cima pode empurrar o cabeçalho tocado para fora da tela.
    requestAnimationFrame(() => {
      if (button.getBoundingClientRect().top < HEADER_OFFSET) scrollToTarget(button);
    });
  };

  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="pb-24 sm:pb-32">
      <Container>
        <SectionHeader id="servicos-titulo" {...headings.services} />
        <SegmentFilter
          label="Filtrar serviços por segmento"
          options={options}
          value={segment}
          onChange={setSegment}
          className="mt-8"
        />
        <div
          className="mt-10 border-b border-line lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:border-b-0"
          style={{ gridTemplateRows: `repeat(${visible.length}, auto) 1fr` }}
        >
          {visible.map((service) => {
            const open = service.id === active;
            return (
              <div key={service.id} className="lg:contents">
                <ServiceListItem
                  id={service.id}
                  name={service.name}
                  summary={service.summary}
                  count={countItems(service)}
                  open={open && !collapsed}
                  onSelect={(button) => select(service.id, button)}
                />
                <div
                  id={`painel-${service.id}`}
                  role="region"
                  aria-labelledby={`servico-${service.id}`}
                  hidden={!open || collapsed}
                  className="lg:col-start-2 lg:row-[1/-1] lg:animate-[surgir_.35s_var(--ease-out-soft)] lg:rounded-3xl lg:bg-green-50"
                >
                  <ServiceDetail
                    service={service}
                    onQuote={() => segment !== "todos" && startWithSegment(segment)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
