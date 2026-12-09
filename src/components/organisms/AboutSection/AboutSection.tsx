import { Container } from "@/components/atoms/Container";
import { Heading } from "@/components/atoms/Heading";
import { LogoMark } from "@/components/atoms/LogoMark";
import { Marquee } from "@/components/atoms/Marquee";
import { Reveal } from "@/components/atoms/Reveal";
import { PrincipleCard } from "@/components/molecules/PrincipleCard";
import { ValueCard } from "@/components/molecules/ValueCard";
import { TeamStrip } from "@/components/organisms/TeamStrip";
import { about } from "@/content/about";
import { headings } from "@/content/home";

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

        <div className="mt-24 grid gap-10 lg:grid-cols-[1fr_2.4fr]">
          <Heading as="h3" size="lg">
            {headings.values.title}
          </Heading>
          <ul className="grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {about.values.map((value, index) => (
              <Reveal as="li" key={value.id} delay={(index % 2) * 0.06}>
                <ValueCard {...value} />
              </Reveal>
            ))}
          </ul>
        </div>

        <Heading as="h3" size="lg" className="mt-28">
          {headings.specialties.title}
        </Heading>
      </Container>
      <Marquee
        label="Especialidades da equipe"
        duration={70}
        className="mt-8 border-y border-line py-7"
      >
        {about.specialties.map((name) => (
          <li key={name} className="flex items-center whitespace-nowrap">
            <span className="font-display text-[clamp(1.4rem,1rem+1.5vw,2.2rem)] leading-none font-medium tracking-[-0.025em] text-green-700">
              {name}
            </span>
            <LogoMark className="mx-7 size-5" />
          </li>
        ))}
      </Marquee>
      <Container className="mt-24">
        <TeamStrip />
      </Container>
    </section>
  );
}
