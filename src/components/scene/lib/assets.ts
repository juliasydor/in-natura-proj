import { BoxGeometry, CylinderGeometry, MeshLambertMaterial, type BufferGeometry } from "three";

/** Geometrias e materiais compartilhados: centenas de peças, poucos objetos na GPU. */
export const unitBox = new BoxGeometry(1, 1, 1);

/** Lambert: a maquete é fosca, e este material pesa bem menos no celular. */
const materials = new Map<string, MeshLambertMaterial>();
export function material(color: string) {
  let entry = materials.get(color);
  if (!entry) {
    entry = new MeshLambertMaterial({ color, flatShading: true });
    materials.set(color, entry);
  }
  return entry;
}

const cylinders = new Map<string, BufferGeometry>();
/** Cilindro de altura 1 com a base em y = 0. */
export function cylinder(top: number, bottom: number, segments: number) {
  const key = `${top}|${bottom}|${segments}`;
  let entry = cylinders.get(key);
  if (!entry) {
    entry = new CylinderGeometry(top, bottom, 1, segments).translate(0, 0.5, 0);
    cylinders.set(key, entry);
  }
  return entry;
}
