import { expect, it } from "vitest";
import { cn } from "./cn";

it("mantém o tamanho do título quando a cor muda", () => {
  expect(cn("text-title text-green-900", "text-white")).toBe("text-title text-white");
  expect(cn("text-hero text-green-900", "text-white")).toBe("text-hero text-white");
});
