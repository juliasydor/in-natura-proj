import { MathUtils, type PerspectiveCamera } from "three";
import { mix, smooth } from "./motion";

export const FOV = 20;

type Key = {
  t: number;
  /** Graus: 45 olha para a quina +x +z. Uma volta completa ao longo da história. */
  azimuth: number;
  elevation: number;
  /** Largura do terreno, em unidades, que deve caber na área livre da tela. */
  span: number;
  target: [number, number, number];
};

/** Nos capítulos a câmera só se inclina para o canto do segmento; o terreno segue inteiro. */
const infra: [number, number, number] = [0.6, -0.6, 0.5];
const energia: [number, number, number] = [0.6, -0.3, -0.6];
const industria: [number, number, number] = [-0.6, -0.5, -0.6];
const construcao: [number, number, number] = [-0.6, -0.3, 0.6];

const path: Key[] = [
  { t: 0, azimuth: 24, elevation: 30, span: 25, target: [0, -0.9, 0] },
  { t: 0.12, azimuth: 36, elevation: 31, span: 24.5, target: [0.2, -0.8, 0.2] },
  { t: 0.22, azimuth: 46, elevation: 32, span: 23.5, target: infra },
  { t: 0.31, azimuth: 58, elevation: 31, span: 23.2, target: infra },
  { t: 0.42, azimuth: 126, elevation: 29, span: 23.5, target: energia },
  { t: 0.51, azimuth: 141, elevation: 28, span: 23.2, target: energia },
  { t: 0.62, azimuth: 216, elevation: 32, span: 23.5, target: industria },
  { t: 0.71, azimuth: 232, elevation: 31, span: 23.2, target: industria },
  { t: 0.8, azimuth: 305, elevation: 29, span: 23.5, target: construcao },
  { t: 0.89, azimuth: 322, elevation: 28, span: 23.2, target: construcao },
  { t: 1, azimuth: 405, elevation: 32, span: 25, target: [0, -0.55, 0] },
];

/** Altura do menu fixo, que cobre o topo da cena. */
export const HEADER = 72;

/** Fração da largura à direita da coluna de texto (medidas do `Container` e de `--gutter`). */
export function freeWidth(width: number) {
  const container = Math.min(width, 2560);
  const gutter = Math.max(48, width * 0.04);
  const textEnd = (width - container) / 2 + gutter + (container - 2 * gutter) * 0.47;
  return Math.min(0.58, 1 - (textEnd + 24) / width);
}

type Point = [number, number, number];
export type Framing = { position: Point; target: Point; azimuth: number };

/** Onde a câmera fica e para onde olha em cada momento da história. */
export function framing(t: number, width: number, height: number, free: number): Framing {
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
  const target: Point = [
    mix(a.target[0], b.target[0], p),
    mix(a.target[1], b.target[1], p),
    mix(a.target[2], b.target[2], p),
  ];

  const covered = height / Math.max(1, height - HEADER);
  const visible = Math.max(span / ((width / height) * free), span * 0.76 * covered);
  const distance = visible / (2 * Math.tan(MathUtils.degToRad(FOV / 2)));
  return {
    position: [
      target[0] + distance * Math.sin(azimuth) * Math.cos(elevation),
      target[1] + distance * Math.sin(elevation),
      target[2] + distance * Math.cos(azimuth) * Math.cos(elevation),
    ],
    target,
    azimuth,
  };
}

/** Desloca a imagem para o centro da área livre: à direita do texto e abaixo do menu. */
export function centerInFreeArea(
  camera: PerspectiveCamera,
  width: number,
  height: number,
  free: number,
) {
  camera.setViewOffset(width, height, (-(1 - free) / 2) * width, -HEADER / 2, width, height);
}
