"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Container } from "@/components/atoms/Container";
import { ContourLines } from "@/components/atoms/ContourLines";
import { MiniDiorama } from "@/components/molecules/MiniDiorama";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { StepContact } from "@/components/molecules/StepContact";
import { StepIndicator } from "@/components/molecules/StepIndicator";
import { StepNeed } from "@/components/molecules/StepNeed";
import { StepSegment } from "@/components/molecules/StepSegment";
import { StepServices } from "@/components/molecules/StepServices";
import { StepSuccess } from "@/components/molecules/StepSuccess";
import { StepSummary } from "@/components/molecules/StepSummary";
import { headings } from "@/content/home";
import { easeOut } from "@/lib/motion";
import type { LeadContact } from "@/lib/schemas";
import { HEADER_OFFSET, scrollToTarget } from "@/lib/scroll";
import { leadResolver } from "@/lib/validation";
import { useSimulator, type Step } from "@/store/simulator";

const steps: Record<Step, { title: string; Content: ComponentType }> = {
  1: { title: "Em qual segmento está o seu projeto?", Content: StepSegment },
  2: { title: "O que você precisa resolver?", Content: StepNeed },
  3: { title: "Serviços sugeridos para o seu projeto", Content: StepServices },
  4: { title: "Para quem enviamos o retorno?", Content: StepContact },
  5: { title: "Confira a sua solicitação", Content: StepSummary },
  6: {
    title: "Recebemos sua solicitação. Nossa equipe comercial vai entrar em contato.",
    Content: StepSuccess,
  },
};

const slide = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 40 }),
  center: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -40 }),
};

export function QuoteSimulator() {
  const step = useSimulator((state) => state.step);
  const segment = useSimulator((state) => state.segment);
  const goTo = useSimulator((state) => state.goTo);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [previous, setPrevious] = useState<Step>(step);
  const [direction, setDirection] = useState(1);
  if (previous !== step) {
    setDirection(step > previous ? 1 : -1);
    setPrevious(step);
  }

  // Fica acima dos passos para que voltar ou trocar de segmento não apague o contato.
  const form = useForm<LeadContact>({
    resolver: leadResolver,
    defaultValues: { name: "", company: "", email: "", phone: "", message: "", consent: false },
  });

  // Ao trocar de passo dentro do painel, o topo dele volta à tela e o foco vai para o título.
  const shown = useRef(step);
  useEffect(() => {
    const panel = panelRef.current;
    if (shown.current === step || !panel) return;
    const inside =
      panel.contains(document.activeElement) || document.activeElement === document.body;
    shown.current = step;
    if (!inside) return;
    if (panel.getBoundingClientRect().top < HEADER_OFFSET) scrollToTarget(panel);
  }, [step]);

  const { title, Content } = steps[step];

  return (
    <section
      id="simulador"
      aria-labelledby="simulador-titulo"
      className="relative overflow-hidden bg-green-900 py-20 sm:py-28"
    >
      <ContourLines className="inset-y-0 right-0 h-full w-full text-green-500/35 lg:w-3/4" />
      <Container className="relative">
        <SectionHeader id="simulador-titulo" {...headings.simulator} inverted />
        <div
          ref={panelRef}
          className="mt-10 grid overflow-hidden rounded-[2rem] bg-white sm:mt-14 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]"
        >
          <div className="order-2 p-5 pb-7 sm:p-10 lg:order-1 lg:p-12">
            <StepIndicator step={step} onGoTo={goTo} />
            <FormProvider {...form}>
              <AnimatePresence mode="wait" initial={false} custom={direction}>
                <m.div
                  key={step}
                  data-reveal
                  custom={direction}
                  variants={slide}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.28, ease: easeOut }}
                  onAnimationStart={(name) => {
                    const focused = document.activeElement;
                    if (name === "center" && (!focused || focused === document.body))
                      titleRef.current?.focus({ preventScroll: true });
                  }}
                  className="mt-9"
                >
                  <h3
                    ref={titleRef}
                    tabIndex={-1}
                    className="mb-6 font-display text-[clamp(1.5rem,1.2rem+1.1vw,2.1rem)] leading-[1.15] font-semibold tracking-[-0.025em] text-balance text-green-900 outline-none"
                  >
                    {title}
                  </h3>
                  <Content />
                </m.div>
              </AnimatePresence>
            </FormProvider>
          </div>
          <div className="order-1 flex items-center justify-center bg-green-50 px-6 py-5 lg:order-2 lg:py-12">
            <MiniDiorama
              active={segment}
              className="max-h-40 w-full lg:sticky lg:top-28 lg:max-h-none lg:max-w-[32rem]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
