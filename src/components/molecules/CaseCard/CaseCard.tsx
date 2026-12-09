import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Case } from "@/content/types";

type Props = { item: Case; onOpen: () => void };

export function CaseCard({ item, onOpen }: Props) {
  return (
    <article className="group relative flex h-full w-[min(84vw,34rem)] flex-col overflow-hidden rounded-3xl bg-white">
      <div className="aspect-[16/10] overflow-hidden">
        <Image
          src={item.image}
          alt={item.imageAlt}
          width={1200}
          height={750}
          sizes="(min-width: 640px) 544px, 84vw"
          draggable={false}
          className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-[1.1] font-semibold tracking-[-0.025em] text-green-900">
            <button
              type="button"
              onClick={onOpen}
              aria-label={`Ver o case ${item.client}`}
              className="text-left after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-4 focus-visible:after:outline-(color:--focus-ring)"
            >
              {item.client}
            </button>
          </h3>
          <ArrowUpRight
            aria-hidden="true"
            className="size-7 shrink-0 text-green-500 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
        <p className="mt-1 text-muted">
          {item.service}, {item.place}
        </p>
        <dl className="mt-auto grid pt-7 sm:grid-cols-[repeat(auto-fit,minmax(0,1fr))] sm:gap-4">
          {item.highlights.map(({ value, label }) => (
            <div
              key={value}
              className="flex flex-row-reverse items-baseline justify-end gap-x-4 border-t border-line py-2.5 max-[22rem]:flex-col-reverse max-[22rem]:items-stretch sm:flex-col-reverse sm:items-stretch sm:pt-3 sm:pb-0"
            >
              <dt className="text-[0.9rem] leading-snug text-muted sm:mt-1">{label}</dt>
              <dd className="w-28 shrink-0 font-display text-[1.15rem] leading-tight font-semibold text-green-700 sm:w-auto sm:text-[1.35rem]">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
