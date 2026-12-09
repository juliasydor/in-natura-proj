"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { ErrorBoundary } from "@/components/atoms/ErrorBoundary";
import { TerrainPoster } from "@/components/atoms/TerrainPoster";
import { TerrainSketch } from "@/components/atoms/TerrainSketch";
import { cn } from "@/lib/cn";

const TerrainCanvas = dynamic(
  () => import("@/components/scene/organisms/TerrainCanvas").then((module) => module.TerrainCanvas),
  { ssr: false },
);

type Props = { compact: boolean };

/** A área da cena que fica livre: abaixo do menu e, no desktop, à direita do texto. */
const frame = "ml-auto h-full pt-18 lg:w-[58%]";
const poster = (
  <div className={frame}>
    <TerrainPoster />
  </div>
);

/** Um esboço segura o lugar até a cena ficar pronta; se ela falhar, entra a imagem. */
export function TerrainStage({ compact }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"waiting" | "ready" | "failed">("waiting");
  const [drawing, setDrawing] = useState(false);
  const [visible, setVisible] = useState(true);
  const fail = useCallback(() => setStatus("failed"), []);
  const reveal = useCallback(() => setDrawing(true), []);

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
    <div ref={ref} className="relative size-full">
      {status === "failed" && poster}
      {status === "waiting" && (
        <noscript>
          <style>{"[data-terrain-sketch]{display:none}"}</style>
          {poster}
        </noscript>
      )}
      {status !== "failed" && (
        <div className={cn(frame, "absolute inset-y-0 right-0 w-full")}>
          <TerrainSketch
            className={cn("transition-opacity duration-700", drawing && "opacity-0")}
          />
        </div>
      )}
      {status === "ready" && (
        <ErrorBoundary onError={fail}>
          <TerrainCanvas active={visible} compact={compact} onReady={reveal} onFail={fail} />
        </ErrorBoundary>
      )}
    </div>
  );
}
