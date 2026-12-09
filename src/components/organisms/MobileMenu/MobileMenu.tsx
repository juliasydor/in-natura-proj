"use client";

import { X } from "lucide-react";
import type { RefObject } from "react";
import { Button } from "@/components/atoms/Button";
import { Logo } from "@/components/atoms/Logo";
import { WhatsAppIcon } from "@/components/atoms/WhatsAppIcon";
import { NavLinks } from "@/components/molecules/NavLinks";
import { whatsappLink } from "@/lib/whatsapp";

type Props = { ref: RefObject<HTMLDialogElement | null>; active: string | null };

/** Menu em tela cheia. O <dialog> nativo prende o foco e fecha com Esc. */
export function MobileMenu({ ref, active }: Props) {
  const close = () => ref.current?.close();
  return (
    <dialog
      ref={ref}
      aria-label="Menu"
      className="m-0 h-dvh max-h-none w-full max-w-none bg-white text-ink open:flex open:flex-col lg:open:hidden"
    >
      <div className="flex h-[4.5rem] shrink-0 items-center justify-between px-5 sm:px-8">
        <Logo />
        <button
          type="button"
          aria-label="Fechar menu"
          onClick={close}
          className="grid size-12 place-items-center rounded-full text-green-900"
        >
          <X aria-hidden="true" className="size-7" />
        </button>
      </div>
      <nav aria-label="Menu" className="flex-1 overflow-y-auto px-5 py-4 sm:px-8">
        <NavLinks
          active={active}
          onNavigate={close}
          className="flex flex-col"
          linkClassName="w-full border-b border-line py-3 text-[2rem] leading-tight tracking-[-0.03em] text-green-900 aria-[current]:text-green-500"
        />
      </nav>
      <div className="flex shrink-0 flex-col gap-3 border-t border-line p-5 sm:px-8">
        <Button variant="quote" size="lg" href="#simulador" onClick={close}>
          Solicitar orçamento
        </Button>
        <Button variant="whatsapp" href={whatsappLink()} external>
          <WhatsAppIcon className="size-5" />
          Chamar no WhatsApp
        </Button>
      </div>
    </dialog>
  );
}
