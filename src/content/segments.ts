import type { Segment, SegmentId } from "./types";

// Textos oficiais do site. `highlights`: seleção a validar com a In Natura.
export const segments: Segment[] = [
  {
    id: "infraestrutura",
    name: "Infraestrutura",
    paragraphs: [
      "Essencial para o desenvolvimento econômico do país, a área de infraestrutura representa importante investimento e os mais diversos benefícios para a população. A atenção aos aspectos ambientais deve estar presente em todas as etapas do empreendimento, desde a concepção e planejamento até a execução do projeto. Isso é fundamental para cumprir com a legislação, reduzir custos e aumentar a competitividade da instituição.",
      "Ainda que com perspectivas diferentes, infraestrutura e meio ambiente são temas que andam juntos: o primeiro visa o desenvolvimento estrutural do país e o segundo pretende garantir uma vida sustentável para as próximas gerações.",
    ],
    highlights: [
      "eia-rima",
      "licencas",
      "planos",
      "outorgas",
      "fauna-flora",
      "acompanhamento",
      "topobatimetria",
      "sondagens",
      "comunicacao-social",
      "pgrcc",
    ],
    sceneLabels: ["EIA/RIMA", "Outorgas", "Monitoramento de obras"],
  },
  {
    id: "energia",
    name: "Energia",
    paragraphs: [
      "Se por um lado a energia é fundamental para o desenvolvimento da sociedade, sendo um dos principais insumos para o crescimento econômico e social, por outro lado oferece um grande número de impactos ao meio ambiente.",
      "Estar atento às particularidades das diferentes formas de geração de energia (hidrelétrica, solar, eólica etc.) garante a redução dos impactos ao meio ambiente, respeitando os requisitos legais e garantindo assim a utilização dos recursos do planeta de forma consciente.",
    ],
    highlights: [
      "aai",
      "eia-rima",
      "planos",
      "acompanhamento",
      "fauna-flora",
      "aneel",
      "apoio-arqueologia",
      "diagnostico-socio",
      "educacao-ambiental",
    ],
    sceneLabels: ["AAI", "PACUERA", "Recuperação de APP"],
  },
  {
    id: "industria",
    name: "Indústria e Serviços",
    paragraphs: [
      "Fundamental para a vida humana e para a economia, o setor de indústria e serviços deve estar em constante busca do equilíbrio entre o meio ambiente e a produtividade.",
      "Reconhecer os impactos ambientais das indústrias e empresas é o primeiro passo para descobrir formas de revertê-los ou amenizá-los, garantindo assim a adequação às normas legais, otimizando os custos e aumentando a competitividade.",
    ],
    highlights: [
      "sga",
      "auditoria-interna",
      "auditoria-compulsoria",
      "lo",
      "ete",
      "carga-poluidora",
      "monitoramento-emissoes",
      "igee",
      "pgrs",
      "passivos",
    ],
    sceneLabels: ["ISO 14001", "Efluentes", "Emissões"],
  },
  {
    id: "construcao",
    name: "Construção Civil",
    paragraphs: [
      "A sustentabilidade na construção civil é um tema cada vez mais indispensável para qualquer empresa do segmento. Isso significa cuidados durante toda a execução da obra.",
      "Muitos impactos podem ser evitados, garantindo, inclusive, um retorno financeiro ao empreendimento. Para isso, é essencial que o projeto seja desenvolvido também com um olhar sustentável, respeitando a legislação e seguindo as políticas para redução de ações prejudiciais ao meio ambiente.",
    ],
    highlights: [
      "licencas",
      "las",
      "eiv-pgt",
      "corte-aterro",
      "pgrcc",
      "locacao",
      "sondagens",
      "permeabilidade",
      "nascentes",
      "ruido",
    ],
    sceneLabels: ["PGRCC", "EIV e PGT", "Sondagens"],
  },
];

export const segmentById = (id: SegmentId) => segments.find((segment) => segment.id === id)!;
