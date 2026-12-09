import Image from "next/image";
import type { Post } from "@/content/types";
import { longDate } from "@/lib/date";

/** Artigo em linha, para a lista abaixo do destaque. */
export function PostRow({ title, date, category, excerpt, image, url }: Post) {
  return (
    <article className="group relative flex h-full gap-5 border-t border-line py-5">
      <Image
        src={image}
        alt=""
        width={240}
        height={240}
        sizes="112px"
        className="size-24 shrink-0 rounded-2xl bg-green-50 object-cover sm:size-28"
      />
      <div className="min-w-0">
        <p className="text-label leading-snug text-muted">
          {category}, <time dateTime={date}>{longDate(date)}</time>
        </p>
        <h3 className="mt-1 font-display text-sub leading-snug font-semibold tracking-[-0.015em] text-green-900 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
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
        <p className="mt-1 line-clamp-2 text-small leading-snug text-muted">{excerpt}</p>
      </div>
    </article>
  );
}
