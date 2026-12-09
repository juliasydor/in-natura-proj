"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { ErrorBoundary } from "@/components/atoms/ErrorBoundary";
import { TerrainPoster } from "@/components/atoms/TerrainPoster";

const TerrainCanvas = dynamic(
  () => import("@/components/scene/organisms/TerrainCanvas").then((module) => module.TerrainCanvas),
  { ssr: false },
);

type Props = { compact: boolean };

const poster = (
  <div className="ml-auto h-full pt-18 lg:w-[58%]">
    <TerrainPoster />
  </div>
);

/** Carrega a cena quando a página já está livre; se ela falhar, mostra a imagem. */
export function TerrainStage({ compact }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"waiting" | "ready" | "failed">("waiting");
  const [visible, setVisible] = useState(true);
  const fail = useCallback(() => setStatus("failed"), []);

  useEffect(() => {
    const start = () => setStatus((current) => (current === "waiting" ? "ready" : current));
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 300);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="size-full">
      {status === "failed" && poster}
      {status === "waiting" && <noscript>{poster}</noscript>}
      {status === "ready" && (
        <ErrorBoundary onError={fail}>
          <TerrainCanvas active={visible} compact={compact} onFail={fail} />
        </ErrorBoundary>
      )}
    </div>
  );
}
