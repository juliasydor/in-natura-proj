"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { Container } from "@/components/atoms/Container";
import { ContourLines } from "@/components/atoms/ContourLines";
import { CaseCard } from "@/components/molecules/CaseCard";
import { CaseDrawer } from "@/components/molecules/CaseDrawer";
import { Scroller } from "@/components/molecules/Scroller";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { cases } from "@/content/cases";
import { headings } from "@/content/home";
import { useModal } from "@/hooks/useModal";

export function CasesCarousel() {
  const [current, setCurrent] = useState(cases[0]);
  const { ref, open, close } = useModal();

  return (
    <section
      id="cases"
      aria-labelledby="cases-titulo"
      className="relative overflow-hidden bg-green-100 py-20 sm:py-28"
    >
      <ContourLines className="inset-0 size-full text-green-500/30" />
      <Container className="relative">
        <Scroller
          label="Cases de sucesso"
          listClassName="mt-10 gap-5 sm:mt-14"
          buttonClassName="bg-white"
          header={<SectionHeader id="cases-titulo" {...headings.cases} />}
        >
          {cases.map((item) => (
            <li key={item.id} className="shrink-0 snap-start">
              <CaseCard
                item={item}
                onOpen={() => {
                  // O conteúdo precisa estar no painel antes de ele entrar na tela.
                  flushSync(() => setCurrent(item));
                  ref.current?.scrollTo(0, 0);
                  open();
                }}
              />
            </li>
          ))}
        </Scroller>
      </Container>
      <CaseDrawer ref={ref} item={current} onClose={close} />
    </section>
  );
}
