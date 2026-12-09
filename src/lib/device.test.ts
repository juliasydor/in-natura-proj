import { expect, it } from "vitest";
import { canRender3D } from "./device";

const iphone = { webgl: true, reducedMotion: false, touch: true, cores: 4 };

it("mostra o 3D em iPhones, que não informam memória", () => {
  expect(canRender3D(iphone)).toBe(true);
});

it("usa a imagem em celulares fracos", () => {
  expect(canRender3D({ ...iphone, deviceMemory: 4 })).toBe(false);
  expect(canRender3D({ ...iphone, deviceMemory: 2, cores: 8 })).toBe(false);
  expect(canRender3D({ ...iphone, deviceMemory: 4, cores: 8 })).toBe(true);
});

it("não trata um computador com pouca memória como celular fraco", () => {
  expect(canRender3D({ ...iphone, touch: false, deviceMemory: 4 })).toBe(true);
});

it("usa a imagem sem WebGL ou com movimento reduzido", () => {
  expect(canRender3D({ ...iphone, reducedMotion: true })).toBe(false);
  expect(canRender3D({ ...iphone, webgl: false })).toBe(false);
});
