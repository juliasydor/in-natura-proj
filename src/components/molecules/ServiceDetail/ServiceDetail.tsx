import { Button } from "@/components/atoms/Button";
import { Text } from "@/components/atoms/Text";
import type { Service } from "@/content/types";

type Props = { service: Service; onQuote: () => void };

export function ServiceDetail({ service, onQuote }: Props) {
  return (
    <div className="pt-1 pb-9">
      <div className="flex flex-col gap-4">
        {service.paragraphs.map((paragraph) => (
          <Text key={paragraph}>{paragraph}</Text>
        ))}
      </div>
      {service.groups.map((group) => (
        <div key={group.title} className="mt-7">
          <h4 className="font-display text-sub font-semibold text-green-900">{group.title}</h4>
          <ul className="mt-3 gap-x-10 sm:columns-2">
            {group.items.map((item) => (
              <li
                key={item.id}
                className="flex break-inside-avoid gap-3 py-1.5 text-small leading-snug"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.4em] size-2 shrink-0 rounded-[2px] bg-green-500"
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
        className="mt-8 w-full sm:w-auto"
      >
        Simular orçamento
      </Button>
    </div>
  );
}
