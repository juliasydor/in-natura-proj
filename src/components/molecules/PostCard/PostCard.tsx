import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Chip } from "@/components/atoms/Chip";
import { Text } from "@/components/atoms/Text";
import type { Post } from "@/content/types";
import { longDate } from "@/lib/date";

/** Artigo em destaque. */
export function PostCard({ title, date, category, excerpt, image, url }: Post) {
  return (
    <article className="group relative grid gap-6 md:grid-cols-2 md:items-center md:gap-12 lg:gap-16">
      <div className="overflow-hidden rounded-3xl bg-green-50">
        <Image
          src={image}
          alt=""
          width={1200}
          height={1200}
          sizes="(min-width: 768px) 46vw, 100vw"
          className="aspect-square max-h-[40rem] w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.02] md:aspect-[5/4]"
        />
      </div>
      <div>
        <p className="flex flex-wrap items-center gap-3 text-muted">
          <Chip>{category}</Chip>
          <time dateTime={date}>{longDate(date)}</time>
        </p>
        <h3 className="mt-4 font-display text-[clamp(1.7rem,1.2rem+1.9vw,2.75rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance text-green-900">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0"
          >
            {title}
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </h3>
        <Text size="lg" className="mt-4">
          {excerpt}
        </Text>
        <p
          aria-hidden="true"
          className="mt-5 inline-flex items-center gap-1.5 font-display font-medium text-green-700 underline decoration-1 underline-offset-4"
        >
          Ler artigo
          <ArrowUpRight className="size-5" />
        </p>
      </div>
    </article>
  );
}
