import { Button } from "@/components/atoms/Button";
import { Text } from "@/components/atoms/Text";
import type { Service } from "@/content/types";

type Props = { service: Service; onQuote: () => void };

export function ServiceDetail({ service, onQuote }: Props) {
  return (
    <div className="pt-2 pb-8 lg:p-10 xl:p-12">
      <p
        aria-hidden="true"
        className="hidden font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.35rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-balance text-green-900 lg:block"
      >
        {service.name}
      </p>
      <div className="flex flex-col gap-4 lg:mt-5">
        {service.paragraphs.map((paragraph) => (
          <Text key={paragraph} className="max-w-[68ch]">
            {paragraph}
          </Text>
        ))}
      </div>
      {service.groups.map((group) => (
        <div key={group.title} className="mt-8">
          <h4 className="font-display text-[1.125rem] font-semibold text-green-900">
            {group.title}
          </h4>
          <ul className="mt-3 gap-x-10 sm:columns-2">
            {group.items.map((item) => (
              <li
                key={item.id}
                className="flex break-inside-avoid gap-3 py-1.5 text-[1rem] leading-snug"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.35em] size-2 shrink-0 rounded-[2px] bg-green-500"
                />
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <Button
        variant="quote"
        size="lg"
        href="#simulador"
        onClick={onQuote}
        className="mt-9 w-full sm:w-auto"
      >
        Simular orçamento
      </Button>
    </div>
  );
}
