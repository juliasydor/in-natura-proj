import type { Stat } from "./types";

/** Números do briefing. A ordem vai da superfície à base do perfil de terreno. */
export const stats: Stat[] = [
  { id: "projetos", value: 1000, prefix: "+", label: "projetos realizados" },
  { id: "clientes", value: 600, prefix: "+", label: "clientes atendidos" },
  { id: "industrias", value: 40, prefix: "+", label: "indústrias assessoradas" },
  { id: "anos", value: 15, prefix: "+", label: "anos de experiência" },
];
