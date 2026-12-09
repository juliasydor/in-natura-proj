import type { Case } from "./types";

// Para incluir um case novo, acrescente um objeto à lista e a imagem em public/images/cases.
export const cases: Case[] = [
  {
    id: "copel",
    client: "COPEL",
    date: "2019-08-09",
    place: "Subestação Cerquilho III",
    service: "Monitoramento ambiental",
    summary:
      "Monitoramento ambiental das obras de construção e instalação da Subestação Cerquilho III.",
    paragraphs: [
      "Serviço de Monitoramento Ambiental dos Aspectos e Impactos provenientes das obras de construção e instalação da Subestação Cerquilho III pela Companhia Paranaense de Energia (COPEL).",
      "Durante 15 meses a equipe In Natura visitou, fiscalizou e avaliou os mais de 20 aspectos ambientais levantados no Relatório Detalhado dos Programas Ambientais (RDPA) e no Plano de Controle Ambiental (PCA).",
    ],
    deliverablesTitle:
      "Após as visitas in situ foram emitidos Relatórios de Inspeção Ambiental, que nortearam ações para redução e mitigação de impactos nos quesitos:",
    deliverables: [
      { text: "Controle de Poeiras e Fumaças" },
      { text: "Gerenciamento de Resíduos Sólidos" },
      { text: "Gerenciamento de Resíduos Perigosos" },
      { text: "Gerenciamento de Efluentes" },
      { text: "Erosão e Sedimentação" },
      { text: "Fauna (Avifauna, Mastofauna, Entomofauna)" },
      { text: "Flora (Reposição Florestal e Conservação)" },
      { text: "Eficácia do Plano de Arqueologia Preventiva" },
      { text: "Outorga para Poço Artesiano" },
      { text: "Risco Ambiental aos trabalhadores" },
    ],
    closing:
      "A equipe In Natura foi mobilizada para interagir com todos os stakeholders, órgãos públicos, funcionários, terceirizados, prestadores de serviço e cliente. Os relatórios apresentados foram avaliados e, através dos controles, análises e fiscalização neles demonstrados, foi aprovada a Licença de Operação.",
    highlights: [
      { value: "15 meses", label: "de acompanhamento em campo" },
      { value: "+20", label: "aspectos ambientais avaliados" },
      { value: "LO", label: "Licença de Operação aprovada" },
    ],
    image: "/images/cases/copel.webp",
    imageAlt: "Profissional com colete da In Natura observa as obras de uma subestação de energia",
  },
  {
    id: "porto-de-imbituba",
    client: "Porto de Imbituba",
    date: "2019-08-05",
    place: "Imbituba, SC",
    service: "Emissões atmosféricas",
    summary:
      "Avaliação ambiental das emissões atmosféricas da operação do porto, junto à SCPar Porto de Imbituba.",
    paragraphs: [
      "Serviço de Avaliação Ambiental dos Aspectos e Impactos Ambientais das emissões atmosféricas da operação do Porto de Imbituba, localizado em Imbituba/SC.",
      "Durante 18 meses, a equipe In Natura desenvolveu, junto à SCPar Porto de Imbituba S.A., estudo técnico relativo às emissões atmosféricas oriundas da atividade portuária.",
    ],
    deliverablesTitle:
      "O estudo foi realizado em 4 etapas e, após visitas técnicas in situ, rodadas de reuniões técnicas e proposição de soluções, foram desenvolvidos os seguintes relatórios técnicos:",
    deliverables: [
      {
        title: "Inventário de Emissões Atmosféricas",
        text: "Levantamento de fontes de emissões atmosféricas.",
      },
      {
        title: "Modelagem de Dispersão Atmosférica",
        text: "Modelagem da pluma de dispersão atmosférica dos poluentes emitidos pela atividade portuária; comparação entre os resultados numericamente modelados e a legislação ambiental vigente; e indicação de fontes de emissão atmosférica críticas.",
      },
      {
        title: "Avaliação da Qualidade do Ar",
        text: "Coleta e análise de amostras atmosféricas por 30 dias consecutivos, em 5 pontos distintos e simultâneos; análise qualitativa das amostras por microscopia de varredura; comparação entre os resultados e a legislação ambiental vigente; avaliação da rede atual de monitoramento de emissões atmosféricas; levantamento de impactos ambientais.",
      },
      {
        title: "Modelagem de Dispersão Atmosférica, 2ª etapa",
        text: "Contemplou as medidas mitigadoras já existentes, propôs novas medidas mitigadoras e as incluiu na modelagem.",
      },
    ],
    highlights: [
      { value: "18 meses", label: "de estudo técnico" },
      { value: "4 etapas", label: "do inventário à modelagem" },
      { value: "30 dias", label: "de amostragem em 5 pontos" },
    ],
    image: "/images/cases/porto-de-imbituba.webp",
    imageAlt: "Mapa técnico do Porto de Imbituba com as fontes de emissão identificadas",
  },
  {
    id: "aeroporto-santos-dumont",
    client: "Aeroporto Santos Dumont",
    date: "2019-08-04",
    place: "Rio de Janeiro, RJ",
    service: "Auditoria ambiental",
    summary: "Auditoria ambiental de acompanhamento em um dos principais aeroportos do país.",
    paragraphs: [
      "Serviço de Auditoria Ambiental e Acompanhamento do cumprimento da legislação e licenças de operação, bem como a realização de medidas para assegurar a proteção ao meio ambiente.",
      "A In Natura realizou a Auditoria Ambiental de Acompanhamento em um dos principais aeroportos do país, o Santos Dumont, no Rio de Janeiro/RJ.",
    ],
    deliverablesTitle: "O trabalho teve por objetivo:",
    deliverables: [
      {
        text: "Auditar o cumprimento das condicionantes da Licença de Operação do aeroporto emitida pelo INEA",
      },
      {
        text: "Verificar o atendimento das normativas legais ambientais no âmbito federal, estadual e municipal",
      },
      {
        text: "Identificar fatores de risco e efetividade das medidas utilizadas para assegurar a proteção ao meio ambiente, em se tratando de resíduos sólidos, efluentes líquidos, emissões atmosféricas, ruídos ambientais, proteção de fauna e flora",
      },
    ],
    closing:
      "A auditoria foi conduzida de acordo com as diretrizes da DZ-056.R-3, por uma equipe de 4 auditores que conduziram a análise prévia da documentação legal do sítio, definiram o escopo e o plano de auditoria, o qual foi aprovado pela auditada, realizaram a auditoria in loco e montaram o Relatório de Auditoria, entregue ao órgão ambiental municipal para registro e aprovação.",
    highlights: [
      { value: "4 auditores", label: "na equipe da auditoria" },
      { value: "LO", label: "condicionantes do INEA auditadas" },
      { value: "DZ-056.R-3", label: "diretriz seguida" },
    ],
    image: "/images/cases/aeroporto-santos-dumont.webp",
    imageAlt: "Cabeceira da pista 20 do Aeroporto Santos Dumont com montanhas ao fundo",
  },
  {
    id: "ccr",
    client: "CCR",
    date: "2019-08-02",
    place: "BR-277, BR-376, PR-151 e BR-373",
    service: "Monitoramento de obras",
    summary:
      "Monitoramento ambiental de obras em quatro rodovias, para atender as condicionantes das licenças.",
    paragraphs: [
      "Monitoramento Ambiental de obras nas BR-277, BR-376, PR-151 e BR-373 para atendimento das condicionantes das Licenças Ambientais, bem como atendimento ao Sistema de Gestão Ambiental da CCR.",
      "Com base nos indicadores ambientais específicos do cliente, a In Natura vai a campo de forma periódica e sistemática com equipe especializada e multidisciplinar para atendimento e levantamento das condicionantes detalhadas em check-list e fichas de avaliação previamente elaboradas, registrando medidas adotadas e reportando correções necessárias.",
    ],
    deliverablesTitle: "Este escopo abrange ainda:",
    deliverables: [
      { text: "Vistoria mensal em cada obra de duplicação" },
      { text: "Elaboração de fichas de ocorrências" },
      {
        text: "Apresentação de relatório mensal específico para cada empreendimento em obra de duplicação / LI emitida",
      },
      { text: "Relatórios de requerimento de Licença de Operação" },
      {
        text: "Relatórios para obtenção de autorizações ambientais/florestais para pequenas intervenções, tais como áreas de apoio (bota-fora e jazidas), correções de erosões e sistemas de drenagem",
      },
      {
        text: "Execução dos serviços de consultoria técnica ambiental (amostragem in situ e elaboração de relatórios) para análise da qualidade de água em corpos hídricos localizados na região das obras de duplicação da Rodovia do Café (BR-376), do km 232+400 ao km 244+000, em atendimento às condicionantes da LI",
      },
      {
        text: "Todos os demais serviços necessários à completa execução do objeto, incluindo o fornecimento de todos os materiais, equipamentos e mão de obra",
      },
    ],
    highlights: [
      { value: "4 rodovias", label: "monitoradas durante as obras" },
      { value: "Mensal", label: "vistoria em cada duplicação" },
    ],
    image: "/images/cases/ccr.webp",
    imageAlt: "Rodovia em curva ao lado de um talude recuperado com vegetação",
  },
];
