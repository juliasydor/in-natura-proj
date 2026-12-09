import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { MathUtils, Vector3, type DirectionalLight, type PerspectiveCamera } from "three";
import { mix, smooth } from "@/components/scene/lib/motion";
import { storyProgress } from "@/lib/story";

type Key = {
  t: number;
  /** Graus: 45 olha para a quina +x +z. Uma volta completa ao longo da história. */
  azimuth: number;
  elevation: number;
  /** Largura do terreno, em unidades, que deve caber na área livre da tela. */
  span: number;
  target: [number, number, number];
};

const infra: [number, number, number] = [3.7, 0.5, 2.9];
const energia: [number, number, number] = [3.7, 1.2, -3.9];
const industria: [number, number, number] = [-3.5, 0.7, -4.1];
const construcao: [number, number, number] = [-3.4, 1.5, 3.9];

const path: Key[] = [
  { t: 0, azimuth: 24, elevation: 30, span: 20, target: [0, -0.9, 0] },
  { t: 0.12, azimuth: 36, elevation: 31, span: 18.5, target: [0.4, -0.7, 0.4] },
  { t: 0.22, azimuth: 46, elevation: 31, span: 11.5, target: infra },
  { t: 0.31, azimuth: 58, elevation: 29, span: 11.2, target: infra },
  { t: 0.42, azimuth: 126, elevation: 26, span: 12, target: energia },
  { t: 0.51, azimuth: 141, elevation: 24, span: 11.6, target: energia },
  { t: 0.62, azimuth: 216, elevation: 31, span: 11.6, target: industria },
  { t: 0.71, azimuth: 232, elevation: 29, span: 11.2, target: industria },
  { t: 0.8, azimuth: 305, elevation: 25, span: 12, target: construcao },
  { t: 0.89, azimuth: 322, elevation: 24, span: 11.8, target: construcao },
  { t: 1, azimuth: 405, elevation: 32, span: 21, target: [0, -0.55, 0] },
];

/** Altura do menu fixo, que cobre o topo da cena. */
const HEADER = 72;

const look = new Vector3();

type Props = {
  /** No celular a cena usa a largura toda; no desktop, só a parte à direita do texto. */
  compact: boolean;
};

/** Fração da largura à direita da coluna de texto (medidas do `Container`). */
function freeWidth(width: number) {
  const container = Math.min(width, 1376);
  const textEnd = (width - container) / 2 + 48 + (container - 96) * 0.42;
  return Math.min(0.58, 1 - (textEnd + 24) / width);
}

/** Amortece o progresso, conduz a câmera e leva a luz junto, como uma maquete em mesa giratória. */
export function CameraRig({ compact }: Props) {
  const camera = useThree((state) => state.camera) as PerspectiveCamera;
  const size = useThree((state) => state.size);
  const light = useRef<DirectionalLight>(null);
  const free = compact ? 1 : freeWidth(size.width);

  useEffect(() => {
    const shift = (1 - free) / 2;
    const { width, height } = size;
    camera.setViewOffset(width, height, -shift * width, -HEADER / 2, width, height);
    return () => camera.clearViewOffset();
  }, [camera, size, free]);

  // Antes das peças, para todas lerem o mesmo progresso neste quadro.
  useFrame((_, delta) => {
    const step = 1 - Math.exp(-5 * Math.min(delta, 0.1));
    const gap = storyProgress.target - storyProgress.current;
    storyProgress.current += Math.abs(gap) < 0.00005 ? gap : gap * step;

    const t = storyProgress.current;
    const next = Math.max(
      1,
      path.findIndex((key) => key.t >= t),
    );
    const a = path[next - 1];
    const b = path[next];
    const p = smooth((t - a.t) / (b.t - a.t));

    const azimuth = MathUtils.degToRad(mix(a.azimuth, b.azimuth, p));
    const elevation = MathUtils.degToRad(mix(a.elevation, b.elevation, p));
    const span = mix(a.span, b.span, p);
    look.set(
      mix(a.target[0], b.target[0], p),
      mix(a.target[1], b.target[1], p),
      mix(a.target[2], b.target[2], p),
    );

    const aspect = size.width / size.height;
    const covered = size.height / Math.max(1, size.height - HEADER);
    const height = Math.max(span / (aspect * free), span * 0.76 * covered);
    const distance = height / (2 * Math.tan(MathUtils.degToRad(camera.fov / 2)));
    camera.position.set(
      look.x + distance * Math.sin(azimuth) * Math.cos(elevation),
      look.y + distance * Math.sin(elevation),
      look.z + distance * Math.cos(azimuth) * Math.cos(elevation),
    );
    camera.lookAt(look);

    const side = azimuth - 0.95;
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
