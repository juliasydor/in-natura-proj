"use client";

import { X } from "lucide-react";
import Image from "next/image";
import type { RefObject } from "react";
import { Button } from "@/components/atoms/Button";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import type { Case } from "@/content/types";
import { longDate } from "@/lib/date";

type Props = { ref: RefObject<HTMLDialogElement | null>; item: Case; onClose: () => void };

/** Painel lateral com o case completo. Esc, fundo e botão fecham; o foco volta ao card. */
export function CaseDrawer({ ref, item, onClose }: Props) {
  return (
    <dialog
      ref={ref}
      aria-labelledby="case-titulo"
      data-lenis-prevent
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="drawer m-0 ml-auto h-dvh max-h-none w-full max-w-[46rem] overflow-y-auto bg-white text-ink sm:rounded-l-[2rem]"
    >
      <div className="relative">
        <Image
          src={item.image}
          alt={item.imageAlt}
          width={1200}
          height={750}
          sizes="(min-width: 736px) 736px, 100vw"
          className="aspect-[16/9] w-full object-cover"
        />
        <button
          type="button"
          aria-label="Fechar case"
          onClick={onClose}
          className="absolute top-4 right-4 grid size-12 place-items-center rounded-full bg-white text-green-900 focus-visible:rounded-full focus-visible:-outline-offset-3"
        >
          <X aria-hidden="true" className="size-6" />
        </button>
      </div>
      <div className="p-6 pb-10 sm:p-10">
        <Heading id="case-titulo">{item.client}</Heading>
        <Text size="lg" className="mt-2">
          {item.service}, {item.place}
        </Text>
        <Text className="mt-1">
          Publicado em <time dateTime={item.date}>{longDate(item.date)}</time>
        </Text>
        <div className="mt-7 flex flex-col gap-4">
          {item.paragraphs.map((paragraph) => (
            <Text key={paragraph}>{paragraph}</Text>
          ))}
        </div>
        <Text className="mt-7 font-medium text-green-900">{item.deliverablesTitle}</Text>
        <ul className="mt-3">
          {item.deliverables.map(({ title, text }) => (
            <li key={title ?? text} className="flex gap-3.5 border-t border-line py-3 leading-snug">
              <span
                aria-hidden="true"
                className="mt-[0.4em] size-2 shrink-0 rounded-[2px] bg-green-500"
              />
              <span>
                {title && <strong className="block font-semibold text-green-900">{title}</strong>}
                {text}
              </span>
            </li>
          ))}
        </ul>
        {item.closing && <Text className="mt-5">{item.closing}</Text>}
        <Button
          variant="quote"
          size="lg"
          href="#simulador"
          onClick={onClose}
          className="mt-9 w-full sm:w-auto"
        >
          Simular orçamento
        </Button>
      </div>
    </dialog>
  );
}
