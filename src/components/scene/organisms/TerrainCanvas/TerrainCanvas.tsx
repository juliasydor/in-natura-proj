"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useRef, useState } from "react";
import { FrameGuard } from "@/components/scene/atoms/FrameGuard";
import { LabelProjector } from "@/components/scene/atoms/LabelProjector";
import { SceneLabel } from "@/components/scene/atoms/SceneLabel";
import { FOV } from "@/components/scene/lib/camera";
import { sceneLabels } from "@/components/scene/lib/labels";
import { CameraRig } from "@/components/scene/organisms/CameraRig";
import { TerrainDiorama } from "@/components/scene/organisms/TerrainDiorama";

type Props = {
  /** Fora da tela, a cena para de desenhar. */
  active: boolean;
  /** A cena vai desenhar o primeiro quadro. */
  onReady: () => void;
  onFail: () => void;
};

function ContextGuard({ onFail }: Pick<Props, "onFail">) {
  const canvas = useThree((state) => state.gl.domElement);
  useEffect(() => {
    canvas.addEventListener("webglcontextlost", onFail);
    return () => canvas.removeEventListener("webglcontextlost", onFail);
  }, [canvas, onFail]);
  return null;
}

export function TerrainCanvas({ active, onReady, onFail }: Props) {
  const [maxDpr, setMaxDpr] = useState(1.75);
  const [warm, setWarm] = useState(false);
  const start = useCallback(() => {
    setWarm(true);
    onReady();
  }, [onReady]);
  const elements = useRef<(HTMLDivElement | null)[]>([]);

  return (
    <div aria-hidden="true" className="relative size-full overflow-hidden">
      <Canvas
        flat
        shadows="percentage"
        dpr={[1, maxDpr]}
        frameloop={warm && active ? "always" : "never"}
        camera={{ fov: FOV, near: 10, far: 160, position: [20, 25, 45] }}
        gl={{ powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          // A checagem obriga o navegador a esperar cada shader; só interessa ao desenvolver.
          gl.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
        }}
        style={{ pointerEvents: "none" }}
      >
        <FrameGuard onSlow={() => setMaxDpr(1)} />
        <ContextGuard onFail={onFail} />
        <CameraRig />
        <TerrainDiorama onReady={start} />
        <LabelProjector labels={sceneLabels} elements={elements} />
      </Canvas>
      {sceneLabels.map((label, index) => (
        <SceneLabel
          key={label.id}
          highlight={label.highlight}
          ref={(element) => {
            elements.current[index] = element;
          }}
        >
          {label.text}
        </SceneLabel>
      ))}
    </div>
  );
}
