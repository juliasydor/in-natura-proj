import {
  BufferAttribute,
  BufferGeometry,
  Matrix4,
  Mesh,
  type MeshLambertMaterial,
  type Object3D,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/** Cópia sem índice, só com o que o material usa, pintada e já no lugar. */
function bake(mesh: Mesh, matrix: Matrix4) {
  const source = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry;
  const { r, g, b } = (mesh.material as MeshLambertMaterial).color;
  const position = source.getAttribute("position").clone() as BufferAttribute;
  const colors = new Float32Array(position.count * 3);
  for (let i = 0; i < colors.length; i += 3) colors.set([r, g, b], i);
  const copy = new BufferGeometry();
  copy.setAttribute("position", position);
  copy.setAttribute("normal", source.getAttribute("normal").clone());
  copy.setAttribute("color", new BufferAttribute(colors, 3));
  return copy.applyMatrix4(matrix);
}

/** Funde as malhas de um grupo em uma geometria, com a cor de cada uma nos vértices. */
export function mergeMeshes(root: Object3D): BufferGeometry {
  root.updateWorldMatrix(true, true);
  const toRoot = root.matrixWorld.clone().invert();
  const parts: BufferGeometry[] = [];
  root.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    parts.push(bake(object, new Matrix4().multiplyMatrices(toRoot, object.matrixWorld)));
  });
  return mergeGeometries(parts);
}
