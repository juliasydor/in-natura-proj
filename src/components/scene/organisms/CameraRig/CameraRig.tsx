import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import type { DirectionalLight, PerspectiveCamera } from "three";
import { centerInFreeArea, framing, freeWidth } from "@/components/scene/lib/camera";
import { storyProgress } from "@/lib/story";

type Props = {
  /** No celular a cena usa a largura toda; no desktop, só a parte à direita do texto. */
  compact: boolean;
};

/** Amortece o progresso, conduz a câmera e leva a luz junto, como uma maquete em mesa giratória. */
export function CameraRig({ compact }: Props) {
  const camera = useThree((state) => state.camera) as PerspectiveCamera;
  const size = useThree((state) => state.size);
  const light = useRef<DirectionalLight>(null);
  const free = compact ? 1 : freeWidth(size.width);

  useEffect(() => {
    centerInFreeArea(camera, size.width, size.height, free);
    return () => camera.clearViewOffset();
  }, [camera, size, free]);

  // Antes das peças, para todas lerem o mesmo progresso neste quadro.
  useFrame((_, delta) => {
    const step = 1 - Math.exp(-5 * Math.min(delta, 0.1));
    const gap = storyProgress.target - storyProgress.current;
    storyProgress.current += Math.abs(gap) < 0.00005 ? gap : gap * step;

    const view = framing(storyProgress.current, size.width, size.height, free);
    camera.position.set(...view.position);
    camera.lookAt(...view.target);

    const side = view.azimuth - 0.95;
    light.current?.position.set(Math.sin(side) * 11, 15, Math.cos(side) * 11);
  }, -1);

  return (
    <>
      <hemisphereLight args={["#ffffff", "#c9dcc0", 2.1]} />
      <directionalLight
        ref={light}
        intensity={2}
        castShadow
        shadow-mapSize={compact ? [1024, 1024] : [2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
      >
        <orthographicCamera attach="shadow-camera" args={[-11, 11, 11, -11, 1, 40]} />
      </directionalLight>
    </>
  );
}
