"use client";

import { useCallback, useEffect, useRef } from "react";
import { lockScroll } from "@/lib/scroll";

/** <dialog> modal: foco preso, Esc e devolução do foco vêm do navegador. */
export function useModal() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    const unlock = () => lockScroll(false);
    dialog?.addEventListener("close", unlock);
    return () => dialog?.removeEventListener("close", unlock);
  }, []);

  const open = useCallback(() => {
    ref.current?.showModal();
    lockScroll(true);
  }, []);
  const close = useCallback(() => {
    ref.current?.close();
    // Antes do evento "close", para um link de âncora dentro do painel já poder rolar a página.
    lockScroll(false);
  }, []);

  return { ref, open, close };
}
