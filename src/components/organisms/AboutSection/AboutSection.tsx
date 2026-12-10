import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { LogoMark } from "@/components/atoms/LogoMark";
import { Marquee } from "@/components/atoms/Marquee";
import { Reveal } from "@/components/atoms/Reveal";
import { Text } from "@/components/atoms/Text";
import { PrincipleCard } from "@/components/molecules/PrincipleCard";
import { ValueCard } from "@/components/molecules/ValueCard";
import { TeamStrip } from "@/components/organisms/TeamStrip";
import { about } from "@/content/about";
import { headings } from "@/content/home";

const half = Math.ceil(about.specialties.length / 2);
const specialtyRows = [about.specialties.slice(0, half), about.specialties.slice(half)];

export function AboutSection() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-titulo"
      className="overflow-x-clip pt-16 pb-24 sm:pt-24 sm:pb-32"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div>
            <Heading id="sobre-titulo">{headings.about.title}</Heading>
            <p className="mt-7 max-w-[58ch] text-lead leading-[1.55] text-pretty text-ink/85">
              {about.intro}
            </p>
          </div>
          <div>
            <p className="font-display text-sub leading-snug font-semibold text-green-900">
              {about.audienceIntro}
            </p>
            <ul className="mt-5">
              {about.audiences.map(({ title, detail }) => (
                <li key={title} className="border-t border-line py-4">
                  <span className="font-medium text-ink">{title}</span>
                  {detail && <span className="block text-small text-muted">{detail}</span>}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Reveal className="mt-20 grid gap-4 lg:grid-cols-[1.5fr_1fr_1fr]">
          <PrincipleCard title="Propósito" text={about.purpose} emphasis />
          <PrincipleCard title="Missão" text={about.mission} />
          <PrincipleCard title="Visão" text={about.vision} />
        </Reveal>
      </Container>

      <div className="mt-20 bg-orange-100/50 py-16 sm:mt-24 sm:py-24">
        <Container>
          <Heading as="h3">{headings.values.title}</Heading>
          <ul className="mt-9 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {about.values.map((value, index) => (
              <Reveal as="li" key={value.id} delay={(index % 3) * 0.06}>
                <ValueCard {...value} />
              </Reveal>
            ))}
          </ul>
        </Container>
      </div>

      <Container>
        {/* Mesma grade dos valores: as faixas começam junto com o segundo cartão. */}
        <div className="mt-24 grid gap-8 lg:grid-cols-3 lg:items-center lg:gap-4">
          <div>
            <Heading as="h3" size="lg">
              {headings.specialties.title}
            </Heading>
            <Text size="lg" className="mt-3">
              {headings.specialties.text}
            </Text>
          </div>
          {/* Vai até a borda da janela: dos dois lados no celular, só à direita no desktop. */}
          <div className="flex min-w-0 flex-col gap-5 motion-safe:max-lg:-mx-(--gutter) motion-safe:lg:mr-[calc(-1*var(--gutter)-max(0px,50vw-80rem))] lg:col-span-2 lg:gap-7">
            {specialtyRows.map((row, index) => (
              <Marquee
                key={row[0]}
                label={`Especialidades da equipe, lista ${index + 1} de ${specialtyRows.length}`}
                duration={55}
                copies={3}
                reverse={index % 2 === 1}
                className="motion-reduce:[&_ul]:justify-start"
              >
                {row.map((name) => (
                  <li key={name} className="flex items-center whitespace-nowrap">
                    <span className="font-display text-[clamp(1.25rem,1.05rem+0.8vw,1.75rem)] leading-tight font-medium tracking-[-0.02em] text-green-700">
                      {name}
                    </span>
                    <LogoMark className="mx-6 size-4" />
                  </li>
                ))}
              </Marquee>
            ))}
          </div>
        </div>
      </Container>
      <Container className="mt-24">
        <TeamStrip />
      </Container>
    </section>
  );
}
