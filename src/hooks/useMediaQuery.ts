import { useCallback, useSyncExternalStore } from "react";

/** A partir daqui a página usa o menu aberto e o palco 3D em tela cheia (`lg` do Tailwind). */
export const WIDE = "(min-width: 64rem)";

/** Acompanha uma media query. `server` é o valor usado no HTML e na hidratação. */
export function useMediaQuery(query: string, server: boolean): boolean {
  const subscribe = useCallback(
    (notify: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", notify);
      return () => list.removeEventListener("change", notify);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => server,
  );
}
