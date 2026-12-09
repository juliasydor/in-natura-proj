import { Container } from "@/components/atoms/Container";
import { StrataEdge } from "@/components/atoms/StrataEdge";
import { ExperienceSeal } from "@/components/molecules/ExperienceSeal";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { StatStratum } from "@/components/molecules/StatStratum";
import { headings } from "@/content/home";
import { stats } from "@/content/stats";

/** Da vegetação à rocha: cada indicador ocupa uma camada do perfil. */
const layers = [
  { hatch: "vegetacao", background: "bg-green-700", edge: "text-green-700" },
  { hatch: "solo", background: "bg-[#6e4d36]", edge: "text-[#6e4d36]", flip: true },
  { hatch: "argila", background: "bg-earth-700", edge: "text-earth-700" },
  { hatch: "rocha", background: "bg-earth-900", edge: "text-earth-900", flip: true },
] as const;

export function StatsBand() {
  return (
    <section aria-labelledby="indicadores-titulo" className="relative bg-white pt-20 sm:pt-28">
      <Container>
        <SectionHeader id="indicadores-titulo" {...headings.stats} />
      </Container>
      <ul className="mt-20 sm:mt-28">
        {stats.map((stat, index) => (
          <StatStratum key={stat.id} stat={stat} {...layers[index]}>
            {stat.id === "anos" && (
              <ExperienceSeal className="size-28 shrink-0 sm:size-44 lg:size-56" />
            )}
          </StatStratum>
        ))}
      </ul>
      <StrataEdge className="relative z-10 -mt-10 text-white sm:-mt-16" />
    </section>
  );
}
