import { PerspectiveCamera, Vector3 } from "three";
import { describe, expect, it } from "vitest";
import { centerInFreeArea, FOV, framing, freeWidth, HEADER } from "./camera";
import { HALF, LEVELS } from "./terrain";

/** Quinas do bloco e as pontas mais altas: aerogerador e guindaste. */
const extremes = [
  ...[-HALF, HALF].flatMap((x) =>
    [-HALF, HALF].flatMap((z) => [0, LEVELS.rock].map((y) => new Vector3(x, y, z))),
  ),
  new Vector3(1.3, 4.9, -5.6),
  new Vector3(-2.1, 4.6, 3.25),
];

/** Retângulo do terreno na tela, em pixels, ao longo de toda a história. */
function bounds(width: number, height: number, compact: boolean) {
  const free = compact ? 1 : freeWidth(width);
  const camera = new PerspectiveCamera(FOV, width / height, 10, 160);
  centerInFreeArea(camera, width, height, free);
  const box = { left: Infinity, right: -Infinity, top: Infinity, bottom: -Infinity, widest: 0 };
  for (let t = 0; t <= 1.0001; t += 0.01) {
    const view = framing(Math.min(t, 1), width, height, free);
    camera.position.set(...view.position);
    camera.lookAt(...view.target);
    camera.updateMatrixWorld();
    const points = extremes.map((point) => point.clone().project(camera));
    const xs = points.map(({ x }) => ((x + 1) / 2) * width);
    const ys = points.map(({ y }) => ((1 - y) / 2) * height);
    box.left = Math.min(box.left, ...xs);
    box.right = Math.max(box.right, ...xs);
    box.top = Math.min(box.top, ...ys);
    box.bottom = Math.max(box.bottom, ...ys);
    box.widest = Math.max(box.widest, Math.max(...xs) - Math.min(...xs));
  }
  return { ...box, freeLeft: (1 - free) * width };
}

describe("enquadramento da cena", () => {
  it.each([
    [1024, 768],
    [1351, 768],
    [1521, 730],
    [1905, 950],
    [2545, 1300],
  ])("no desktop %i×%i, o terreno cabe inteiro ao lado do texto", (width, height) => {
    const box = bounds(width, height, false);
    expect(box.left).toBeGreaterThanOrEqual(box.freeLeft);
    expect(box.right).toBeLessThanOrEqual(width);
    expect(box.top).toBeGreaterThanOrEqual(HEADER);
    expect(box.bottom).toBeLessThanOrEqual(height);
    expect(box.widest / width).toBeLessThanOrEqual(0.45);
  });

  it.each([
    [360, 270],
    [390, 320],
    [768, 390],
  ])("no celular e no tablet, palco de %i×%i, o terreno cabe inteiro", (width, height) => {
    const box = bounds(width, height, true);
    expect(box.left).toBeGreaterThanOrEqual(0);
    expect(box.right).toBeLessThanOrEqual(width);
    expect(box.top).toBeGreaterThanOrEqual(HEADER);
    expect(box.bottom).toBeLessThanOrEqual(height);
  });
});
