import { BoxGeometry, CylinderGeometry, MeshStandardMaterial, type BufferGeometry } from "three";

/** Geometrias e materiais compartilhados: centenas de peças, poucos objetos na GPU. */
export const unitBox = new BoxGeometry(1, 1, 1);

const materials = new Map<string, MeshStandardMaterial>();
export function material(color: string) {
  let entry = materials.get(color);
  if (!entry) {
    entry = new MeshStandardMaterial({ color, flatShading: true, roughness: 0.95 });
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
