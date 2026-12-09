import type { ValueId } from "./types";

type Value = { id: ValueId; name: string; text: string };

const values: Value[] = [
  {
    id: "satisfacao",
    name: "Satisfação do cliente",
    text: "Atender a expectativa do cliente antes, durante e depois do atendimento. Propor soluções com qualidade por meio da nossa equipe especializada.",
  },
  {
    id: "dialogo",
    name: "Diálogo",
    text: "Manter o clima de boa vontade e compreensão entre todos com clareza, respeito e assertividade.",
  },
  {
    id: "honestidade",
    name: "Honestidade",
    text: "Agir com base na verdade e na justiça, cumprindo estritamente todas as legislações de maneira eficiente e imparcial.",
  },
  {
    id: "atmosfera",
    name: "Atmosfera",
    text: "Fomentamos o acolhimento e o espírito de equipe, transformando nosso time em uma grande família colaborativa.",
  },
  {
    id: "pertencimento",
    name: "Pertencimento",
    text: "Mantemos nosso propósito latente, celebrando nossas conquistas e buscando nossos resultados juntos.",
  },
  {
    id: "reconhecimento",
    name: "Reconhecimento",
    text: "Valorizamos as competências, habilidades e talentos da nossa equipe, reconhecendo os méritos, pensando na satisfação do time e na flexibilidade na resolução de problemas.",
  },
];

export const about = {
  intro:
    "Desde 2009 atuando em todo o território nacional, a In Natura Soluções Ambientais dedica-se à prestação de serviços nas áreas de consultoria ambiental, licenciamento, auditorias e projetos de engenharia em meio ambiente.",
  audienceIntro: "Serviços especializados para empreendimentos públicos e privados",
  audiences: [
    {
      title: "Obras de infraestrutura",
      detail:
        "Loteamentos, mineração, rodovias, aeroportos, ferrovias, portos, saneamento, aterros industriais e públicos e unidades de tratamento de gás e biogás",
    },
    { title: "Energia", detail: "Geração e transmissão" },
    { title: "Indústrias e serviços", detail: "" },
    { title: "Construção civil", detail: "Leve e pesada" },
  ],
  mission:
    "Proporcionar soluções ágeis, personalizadas e sustentáveis, tornando-se o elo entre o cliente, o órgão ambiental e a sociedade.",
  vision:
    "Atuar em todo o território nacional nos segmentos da Indústria, Construção Civil, Energia e Infraestrutura com crescimento contínuo, transformando clientes em parceiros da vida.",
  purpose: "Ser agente ativo na mudança do mundo reduzindo os impactos ao meio ambiente.",
  values,
  specialties: [
    "Engenharia Ambiental",
    "Engenharia Cartográfica",
    "Engenharia de Segurança do Trabalho",
    "Engenharia Civil",
    "Biologia",
    "Sociologia",
    "Antropologia",
    "Paleontologia",
    "Geologia",
    "Arqueologia",
    "Topografia",
    "Engenharia Agronômica",
    "Geografia",
    "Química Ambiental",
    "Engenharia Florestal",
    "Direito",
  ],
};
