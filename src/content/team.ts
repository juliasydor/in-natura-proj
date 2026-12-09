import type { TeamMember } from "./types";

const member = (slug: string, name: string, role: string): TeamMember => ({
  name,
  role,
  photo: `/images/time/${slug}.webp`,
});

export const team: TeamMember[] = [
  member("marcus-brisolla", "Marcus Brisolla", "CEO, Químico Ambiental"),
  member(
    "marina-jacometti",
    "Marina Jacometti",
    "Diretora Técnica, Eng. Agrônoma e Tecnóloga em Processos Ambientais",
  ),
  member("tielle-ribeiro", "Tielle Ribeiro", "Gerente ADM/Financeiro/RH"),
  member("mirella-victoria-wiese", "Mirella Victoria Wiese", "Gerente do setor comercial"),
  member("julia-ribeiro", "Júlia Ribeiro", "Gerente do Setor Técnico"),
  member("patricia-niemietz", "Patrícia Niemietz", "Coordenadora do Setor Técnico"),
  member("rodolfo-andrade", "Rodolfo Andrade", "Coordenador do Setor Técnico"),
  member("giovana-maia", "Giovana Maia", "Coordenadora do Setor Técnico"),
  member("alice-moreira", "Alice Moreira", "Administrativo"),
  member("isabella-felix", "Isabella Felix", "Financeiro"),
  member("jessica-machado", "Jessica Machado", "RH"),
  member("claudia-pessini", "Claudia Pessini", "Licitação"),
  member("ana-beatriz-araujo", "Ana Beatriz Araujo", "Licitação"),
  member("thays-nielsen", "Thays Nielsen", "Comercial"),
  member("nina-sydor", "Nina Sydor", "Comercial"),
  member("gabriela-souza", "Gabriela Souza", "Setor Técnico"),
  member("clara-galvao", "Clara Galvão", "Setor Técnico"),
  member("juliana-domakoski", "Juliana Domakoski", "Setor Técnico"),
  member("frederico-jorge", "Frederico Jorge", "Setor Técnico"),
  member("gustavo-thibes", "Gustavo Thibes", "Setor Técnico"),
  member("ana-marciano", "Ana Marciano", "Setor Técnico"),
  member("cristiano-martins", "Cristiano Martins", "Operador de ETE na Gestamp"),
  member("felipe-rodrigues", "Felipe Rodrigues", "Operador de ETE na Neodent"),
  member("valdemir-morais", "Valdemir Morais", "Operador de ETE na ClearCorrect"),
  member("celso-oliveira", "Celso Oliveira", "Volante na EDP"),
];
