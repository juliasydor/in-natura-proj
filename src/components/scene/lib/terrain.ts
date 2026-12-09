/** Bloco de 14 × 14 centrado na origem; o topo da grama fica em y = 0. */
export const HALF = 7;
export const LEVELS = { grass: -0.45, riverBed: -1.15, soil: -1.95, rock: -3.2, water: -0.3 };

/** O rio corre ao longo de x: reto diante do porto, com uma curva a oeste. */
export const riverCenter = (x: number) => (x < 0 ? 0.9 * Math.sin(x * 0.6) ** 2 : 0);
export const riverHalfWidth = (x: number) => (x < 0 ? 0.95 + x * 0.03 : 0.95);

export const isRiver = (x: number, z: number, margin = 0) =>
  Math.abs(z - riverCenter(x)) < riverHalfWidth(x) + margin;
