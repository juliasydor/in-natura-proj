import { ServiceDetail } from "@/components/molecules/ServiceDetail";
import type { Service } from "@/content/types";

type Props = { service: Service; onQuote: () => void };

const countItems = (service: Service) =>
  service.groups.reduce((total, group) => total + group.items.length, 0);

/** Linha que abre no "+". É um `details` nativo: funciona sem JavaScript e na busca da página. */
export function ServiceRow({ service, onQuote }: Props) {
  const count = countItems(service);
  return (
    <details className="service-row group/row">
      <summary className="flex min-h-19 list-none items-center gap-5 py-5 transition-colors duration-200 hover:text-green-700 [&::-webkit-details-marker]:hidden">
        <span className="flex-1 sm:flex sm:items-baseline sm:justify-between sm:gap-6">
          <h3 className="font-display text-[clamp(1.3rem,1.15rem+0.6vw,1.75rem)] leading-tight font-medium tracking-[-0.02em] text-balance text-green-900">
            {service.name}
          </h3>
          <span className="text-small whitespace-nowrap text-muted max-sm:mt-0.5 max-sm:block">
            {count} {count === 1 ? "item" : "itens"}
          </span>
        </span>
        <span aria-hidden="true" className="relative size-6 shrink-0 text-green-700">
          <span className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 bg-current" />
          <span className="absolute top-0 left-1/2 h-full w-0.5 -translate-x-1/2 bg-current transition-transform duration-300 ease-out-soft group-open/row:scale-y-0" />
        </span>
      </summary>
      <ServiceDetail service={service} onQuote={onQuote} />
    </details>
  );
}
