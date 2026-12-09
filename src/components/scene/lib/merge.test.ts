import {
  BoxGeometry,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshLambertMaterial,
  Shape,
  Vector3,
} from "three";
import { describe, expect, it } from "vitest";
import { mergeMeshes } from "./merge";

const paint = (color: string) => new MeshLambertMaterial({ color });

function sample() {
  const root = new Group();
  root.position.set(50, 0, 0);
  const box = new Mesh(new BoxGeometry(1, 1, 1), paint("#ff0000"));
  box.position.set(3, 0, 0);
  const inner = new Group();
  inner.position.set(0, 10, 0);
  const shape = new Shape();
  shape.lineTo(1, 0);
  shape.lineTo(0, 1);
  const prism = new Mesh(
    new ExtrudeGeometry(shape, { depth: 1, bevelEnabled: false }),
    paint("#0000ff"),
  );
  inner.add(prism);
  root.add(box, inner);
  return { root, box, prism };
}

const triangles = (mesh: Mesh) =>
  (mesh.geometry.index?.count ?? mesh.geometry.getAttribute("position").count) / 3;

describe("mergeMeshes", () => {
  it("mantém todos os triângulos, com ou sem índice", () => {
    const { root, box, prism } = sample();
    const merged = mergeMeshes(root);
    expect(merged.getAttribute("position").count / 3).toBe(triangles(box) + triangles(prism));
  });

  it("guarda as posições em relação ao grupo, não ao mundo", () => {
    const { root } = sample();
    const merged = mergeMeshes(root);
    merged.computeBoundingBox();
    expect(merged.boundingBox!.min.distanceTo(new Vector3(0, -0.5, -0.5))).toBeCloseTo(0);
    expect(merged.boundingBox!.max.distanceTo(new Vector3(3.5, 11, 1))).toBeCloseTo(0);
  });

  it("leva a cor de cada material para os vértices", () => {
    const { root, box } = sample();
    const color = mergeMeshes(root).getAttribute("color");
    expect([color.getX(0), color.getZ(0)]).toEqual([1, 0]);
    expect([color.getX(triangles(box) * 3), color.getZ(triangles(box) * 3)]).toEqual([0, 1]);
  });

  it("não altera as geometrias originais, que são compartilhadas", () => {
    const { root, box } = sample();
    mergeMeshes(root);
    box.geometry.computeBoundingBox();
    expect(box.geometry.boundingBox!.max.x).toBe(0.5);
    expect(box.geometry.hasAttribute("color")).toBe(false);
  });
});
