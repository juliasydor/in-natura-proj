/** Projeção isométrica simples para ilustrações em SVG. Unidades em "blocos". */
const UNIT = 16;

export function project(x: number, y: number, z = 0): [number, number] {
  return [(x - y) * 0.866 * UNIT, (x + y) * 0.5 * UNIT - z * UNIT];
}

export const points = (...corners: [number, number, number][]) =>
  corners.map((corner) => project(...corner).join(",")).join(" ");
