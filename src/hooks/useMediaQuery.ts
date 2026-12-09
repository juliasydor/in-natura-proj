import { useCallback, useSyncExternalStore } from "react";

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
