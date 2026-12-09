import type { Deadline, Need } from "./types";

// Itens por necessidade: proposta nossa, validar com a In Natura.
export const needs: Need[] = [
  {
    id: "licenciar",
    label: "Licenciar um novo empreendimento ou ampliação",
    itemIds: [
      "viabilidade",
      "licencas",
      "eia-rima",
      "aai",
      "eiv-pgt",
      "outorgas",
      "fauna-flora",
      "relatorios",
    ],
    reason:
      "Para licenciar um empreendimento, partimos dos estudos e das licenças que sustentam o processo no órgão ambiental.",
  },
  {
    id: "regularizar",
    label: "Renovar ou regularizar uma licença",
    itemIds: ["lo", "lor", "lar", "estudos-regularizacao", "relatorios", "defesa-tecnica"],
    reason:
      "Para renovar ou regularizar, olhamos primeiro a licença de operação e os estudos que comprovam a situação atual.",
  },
  {
    id: "condicionantes",
    label: "Atender condicionantes ou uma fiscalização",
    itemIds: [
      "planos",
      "monitoramento-ar-agua",
      "automonitoramento",
      "auditoria-compulsoria",
      "defesa-tecnica",
      "pericias",
    ],
    reason:
      "Condicionantes e fiscalizações pedem planos em execução, monitoramento registrado e defesa técnica.",
  },
  {
    id: "gestao",
    label: "Implantar sistema de gestão ou certificar ISO 14001",
    itemIds: [
      "sga",
      "melhoria-continua",
      "auditoria-interna",
      "auditoria-compulsoria",
      "treinamentos",
    ],
    reason: "Um sistema de gestão se apoia em procedimentos, auditoria e equipe treinada.",
  },
  {
    id: "residuos",
    label: "Gerenciar resíduos, efluentes ou emissões",
    itemIds: [
      "pgrs",
      "pgrcc",
      "classificacao",
      "ete",
      "automonitoramento",
      "carga-poluidora",
      "monitoramento-emissoes",
      "igee",
    ],
    reason:
      "O ponto de partida é classificar o que a operação gera e definir tratamento, controle e destino.",
  },
  {
    id: "campo",
    label: "Fazer estudos técnicos de campo",
    itemIds: [
      "planialtimetrico",
      "topobatimetria",
      "sondagens",
      "pocos",
      "nascentes",
      "fauna-flora",
    ],
    reason: "Estes são os levantamentos de topografia, geologia, fauna e flora feitos em campo.",
  },
  {
    id: "outra",
    label: "Outra necessidade",
    itemIds: [],
    reason:
      "Marque no catálogo o que fizer sentido. Se tiver dúvida, deixe em branco e a equipe orienta.",
  },
];

export const deadlines: Deadline[] = [
  { id: "imediato", label: "Imediato" },
  { id: "ate-3-meses", label: "Até 3 meses" },
  { id: "planejando", label: "Planejando" },
];
