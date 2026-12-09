import type { Post, PostCategory } from "./types";

const post = (
  date: string,
  slug: string,
  category: PostCategory,
  title: string,
  excerpt: string,
): Post => ({
  title,
  date,
  category,
  excerpt,
  image: `/images/blog/${slug}.webp`,
  url: `https://innaturasa.com.br/${slug}/`,
});

// Títulos e resumos entram exatamente como estão no site, sem revisão de texto.
export const posts: Post[] = [
  post(
    "2022-12-13",
    "confraternizacao-2022",
    "Institucional",
    "Confraternização 2022",
    "Dia de confraternização da In Natura! No último sábado reunimos o Time para celebrar as conquistas de mais um ano e também reconhecer os grandes destaques…",
  ),
  post(
    "2022-09-22",
    "academia-de-espartanos-2",
    "Institucional",
    "Academia de Espartanos",
    "Reunimos nosso Time para mais uma Academia de Espartanos, que teve como tema o acompanhamento contínuo de obras e indústrias da In Natura…",
  ),
  post(
    "2022-05-18",
    "visita-a-nuseed",
    "Institucional",
    "Visita a Nuseed",
    "Conhecemos, em Acreuna-GO, um dos campos de produção da Nuseed, cliente para o qual a In Natura realizará assessoria e Responsabilidade Técnica…",
  ),
  post(
    "2022-04-24",
    "melhoria-continua",
    "Institucional",
    "Melhoria contínua",
    "A melhoria contínua é um dos nossos principais pilares, e para alcançar esse objetivo, realizamos periodicamente pesquisas de satisfação com nossos clientes…",
  ),
  post(
    "2022-03-18",
    "investigacao-de-passivo-ambiental",
    "Técnico",
    "Investigação de Passivo Ambiental",
    "A Investigação de Passivo Ambiental tem como objetivo principal identificar a presença ou ausência de contaminação no local alvo de estudo…",
  ),
  post(
    "2022-02-11",
    "nova-legislacao-residuos-perigosos-o-que-mudou",
    "Legislação",
    "NOVA LEGISLAÇÃO – Resíduos Perigosos: O que mudou?",
    "No dia 12 de Janeiro de 2022 foi publicado o Decreto nº 10936 que Regulamenta a Lei nº 12.305, de 2 de agosto de 2010…",
  ),
  post(
    "2022-02-09",
    "recuperacao-de-app",
    "Técnico",
    "Recuperação de APP",
    "Já é possível ver o resultado da nossa atuação em área de preservação permanente no estado de Sergipe, por onde a Chesf (Companhia Hidro Elétrica…",
  ),
  post(
    "2022-01-19",
    "start-2022",
    "Institucional",
    "Start 2022",
    "Ontem realizamos nosso “Start 2022”, onde apresentamos os resultados de 2021 e traçamos as metas para o novo ano…",
  ),
  post(
    "2021-12-17",
    "confraternizacao-2021",
    "Institucional",
    "Confraternização 2021",
    "Dia de confraternização da In Natura! Parabéns, Time, por mais um ano de desafios e grandes realizações! 2022 vem aí, vamos juntos!!",
  ),
  post(
    "2021-11-29",
    "consulta-publica-do-pmau-municipio-de-assai-2",
    "Técnico",
    "Consulta Pública do PMAU – Município de Assaí",
    "Na última quinta-feira realizamos Consulta Pública do Plano Municipal de Arborização Urbana (PMAU) para o Município de Assaí…",
  ),
  post(
    "2021-11-22",
    "ods-todas-as-empresas-podem-contribuir",
    "Técnico",
    "ODS: Todas as empresas podem contribuir",
    "Os Objetivos de Desenvolvimento Sustentável (ODS) são uma agenda mundial composta por 17 objetivos a serem atingidos até 2030…",
  ),
  post(
    "2021-05-21",
    "academia-de-espartanos",
    "Institucional",
    "Academia de Espartanos",
    "Hoje foi dia de Academia de Espartanos, com o tema “Recuperação de Áreas Degradadas – PRAD”. A ênfase do encontro foi no Case da Chesf…",
  ),
];

export const postCategories: PostCategory[] = ["Institucional", "Técnico", "Legislação"];
