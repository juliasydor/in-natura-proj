import { Heading } from "@/components/atoms/Heading";
import { Scroller } from "@/components/molecules/Scroller";
import { TeamCard } from "@/components/molecules/TeamCard";
import { headings } from "@/content/home";
import { team } from "@/content/team";

export function TeamStrip() {
  return (
    <Scroller
      label="Pessoas do Time In Natura"
      listClassName="mt-10 gap-6 pb-4 sm:gap-9"
      header={
        <Heading as="h3" size="lg">
          {headings.team.title}
        </Heading>
      }
    >
      {team.map((member) => (
        <li key={member.name} className="shrink-0 snap-start">
          <TeamCard {...member} />
        </li>
      ))}
    </Scroller>
  );
}
