import type { SegmentId, Service, ServiceItem } from "./types";

const I: SegmentId = "infraestrutura";
const E: SegmentId = "energia";
const N: SegmentId = "industria";
const C: SegmentId = "construcao";
const ALL = [I, E, N, C];

const item = (id: string, label: string, segments: SegmentId[], short?: string): ServiceItem => ({
  id,
  label,
  segments,
  ...(short ? { short } : {}),
});

// Os serviços e subitens são os do site atual.
// A relação subitem x segmento não existe no site: validar com a In Natura.
export const services: Service[] = [
  {
    id: "licenciamento",
    name: "Licenciamento Ambiental",
    summary: "Estudos, licenças e processos junto aos órgãos ambientais.",
    paragraphs: [
      "O Licenciamento Ambiental é uma exigência legal a que estão sujeitos todos os empreendimentos ou atividades que empregam recursos naturais ou que podem causar algum tipo de poluição ou degradação.",
      "É um procedimento administrativo pelo qual é autorizada a localização, instalação, ampliação e operação de empreendimentos e atividades, através da avaliação do órgão fiscalizador. Esta análise se dá pela apresentação de projetos e estudos que atestam as medidas tomadas para proteção do meio ambiente.",
    ],
    groups: [
      {
        title: "Projetos e estudos",
        items: [
          item(
            "viabilidade",
            "Estudos de viabilidade ambiental prévios (etapa pré-investimento)",
            ALL,
            "Estudo de viabilidade ambiental",
          ),
          item("estudos-regularizacao", "Estudos ambientais para regularização", ALL),
          item("aai", "Avaliação Ambiental Integrada (AAI)", [E, I]),
          item("licencas", "Licenças ambientais: LP, LI e LO", ALL, "Licenças LP, LI e LO"),
          item(
            "planos",
            "Planos ambientais: PBA, PCA, PAS, PACUERA, PUR e PRAD",
            [I, E, C],
            "PBA, PCA, PACUERA e PRAD",
          ),
          item(
            "relatorios",
            "Relatórios ambientais: RAS, RAP, RCA e RADA",
            ALL,
            "RAS, RAP, RCA e RADA",
          ),
          item("riscos", "Análises de riscos", ALL),
          item("planos-diretores", "Planos diretores", [I]),
          item("eia-rima", "EIA/RIMA", [I, E, N]),
          item(
            "eiv-pgt",
            "Estudo de impacto de vizinhança e de trânsito (EIV e PGT)",
            [I, C, N],
            "EIV e PGT",
          ),
          item(
            "outorgas",
            "Outorgas de direito de uso de recursos hídricos",
            ALL,
            "Outorga de recursos hídricos",
          ),
          item(
            "autorizacoes",
            "Autorizações ambientais para diversas finalidades",
            ALL,
            "Autorizações ambientais",
          ),
          item("car", "Cadastro ambiental rural (CAR)", [I, E]),
          item("monitoramento-ar-agua", "Monitoramento da qualidade do ar e da água", ALL),
          item(
            "fauna-flora",
            "Inventário e monitoramento de fauna e flora",
            [I, E, C],
            "Fauna e flora",
          ),
          item(
            "passivos",
            "Estudo preliminar e confirmatório de passivos ambientais",
            [N, C, I],
            "Investigação de passivo ambiental",
          ),
          item("pgrs-licenciamento", "PGRS", [N, I, C]),
          item("topografia-licenciamento", "Topografia", ALL),
          item("corte-aterro", "Corte e aterro", [C, I]),
          item("defesa-tecnica", "Defesa técnica ambiental", ALL),
          item("ruido", "Redução de ruído ambiental", [C, N, I]),
        ],
      },
      {
        title: "Processos administrativos",
        items: [
          item("lp", "Licença prévia (LP)", ALL),
          item("li", "Licença de instalação (LI)", ALL),
          item("lo", "Licença de operação (LO)", ALL),
          item("las", "Licença ambiental simplificada (LAS)", [C, N, I]),
          item("lar", "Licença ambiental de regularização (LAR)", ALL),
          item("lor", "Regularização de licença de operação (LOR)", ALL),
          item("autorizacoes-processo", "Autorizações ambientais", ALL),
          item("auditoria-compulsoria-processo", "Auditoria compulsória", [N, E, I]),
          item("outorga-efluente", "Outorga de captação e descarte de efluente", [N, I, E]),
          item("pericias", "Perícias ambientais", ALL),
        ],
      },
    ],
  },
  {
    id: "sistema-de-gestao",
    name: "Sistema de Gestão",
    summary: "Gestão ambiental e de qualidade, com base na ISO 14001.",
    paragraphs: [
      "Oferecemos serviços voltados para a certificação com base na ISO 14001, com sistemas de gestão ambiental personalizados. O Sistema de Gestão Ambiental (SGA) é um conjunto de procedimentos e controles que visam identificar e monitorar os aspectos e impactos ambientais provenientes de um processo produtivo, serviços ou atividades.",
      "Também podemos padronizar os processos e controles através do Sistema de Gestão de Qualidade (SGQ), que viabiliza medir a eficiência e verificar a eficácia das ações tomadas, com foco específico na satisfação do cliente e na melhoria contínua dos processos.",
    ],
    groups: [
      {
        title: "Elaboramos",
        items: [
          item(
            "sga",
            "Sistema de Gestão Ambiental (SGA) conforme ISO 14001",
            [N, E, I],
            "SGA conforme ISO 14001",
          ),
          item("melhoria-continua", "Programa Ambiental de Melhoria Contínua", ALL),
          item("auditoria-interna", "Auditoria Ambiental Interna", [N, E, I]),
          item("auditoria-compulsoria", "Auditoria Ambiental Compulsória", [N, E, I]),
          item("treinamentos", "Treinamentos", ALL),
        ],
      },
    ],
  },
  {
    id: "efluentes",
    name: "Gestão de Efluentes",
    summary: "Tratamento, lançamento e reuso de efluentes líquidos.",
    paragraphs: [
      "A adoção de medidas que viabilizem o lançamento de resíduos líquidos na rede pública de esgoto ou em corpos d'água receptores reforça a responsabilidade socioambiental da organização, além de garantir o seu cumprimento legal.",
      "O tratamento ideal para cada tipo de efluente é indicado de acordo com a carga poluidora e presença de contaminantes. A In Natura realiza visitas técnicas e desenvolve projetos aplicados às necessidades específicas de seus clientes, sempre priorizando o melhor custo-benefício.",
    ],
    groups: [
      {
        title: "Elaboramos",
        items: [
          item(
            "lancamento",
            "Autorização para lançamento de efluentes em rede coletora",
            [N, C],
            "Autorização de lançamento de efluentes",
          ),
          item("automonitoramento", "Automonitoramento", [N, I], "Automonitoramento de efluentes"),
          item("carga-poluidora", "Declaração de Carga Poluidora", [N]),
          item("reuso", "Projetos de Reuso da Água de Chuva", [N, C]),
          item("ete", "Projetos de ETEI, ETES e ETA", [N, I], "Projetos de ETE e ETA"),
        ],
      },
    ],
  },
  {
    id: "emissoes",
    name: "Controle de Emissões Atmosféricas",
    summary: "Diagnóstico, monitoramento e mitigação de emissões.",
    paragraphs: [
      "Controlar as emissões de poluentes atmosféricos representa uma atitude de cooperação para minimização do aquecimento global, além de poder contribuir com a redução dos efeitos das chuvas ácidas e de impactos à camada de ozônio, fenômenos que hoje ameaçam a qualidade de vida no planeta.",
      "A In Natura pode elaborar um plano de controle de emissões gasosas para sua empresa. Para tal, realizamos um diagnóstico inicial para identificar as fontes geradoras e a composição físico-química dos poluentes atmosféricos. Este diagnóstico fomenta o planejamento das ações que visam minimizar e controlar o impacto das emissões atmosféricas no meio ambiente, na saúde dos colaboradores e na comunidade externa.",
    ],
    groups: [
      {
        title: "Elaboramos",
        items: [
          item("mdl", "Projetos de Mecanismo de Desenvolvimento Limpo", [N, E]),
          item("gases-combustao", "Análise de Gases de Combustão e/ou Particulados", [N, E]),
          item(
            "monitoramento-emissoes",
            "Programa de Monitoramento de Emissões Atmosféricas",
            [N, I, E],
            "Monitoramento de emissões",
          ),
          item(
            "relatorios-emissoes",
            "Relatórios de Monitoramento e Automonitoramento de Emissões Atmosféricas",
            [N, I],
          ),
          item(
            "igee",
            "Inventário de Gases de Efeito Estufa, IGEE (Padrão IPCC)",
            [N, E, I],
            "Inventário de gases de efeito estufa",
          ),
          item("mitigacao-gee", "Programas de Mitigação de Gases de Efeito Estufa (GEE)", [N, E]),
        ],
      },
    ],
  },
  {
    id: "residuos-solidos",
    name: "Gestão de Resíduos Sólidos",
    summary: "Da classificação à destinação final, dentro da lei.",
    paragraphs: [
      "A Gestão de Resíduos Sólidos tem por objetivo fornecer subsídios para identificação, armazenamento, transporte interno e externo e destinação final seguros, atendendo a todos os requisitos legais.",
      "A ação precisa da In Natura identifica as propriedades de cada resíduo, impedindo a contaminação do meio ambiente e garantindo a segurança dos colaboradores. Através da análise da atividade e seus processos produtivos, propõem-se a não geração, a redução, a reutilização, a reciclagem e, quando necessário, o descarte de forma correta, com tecnologia apropriada e em local devidamente licenciado.",
    ],
    groups: [
      {
        title: "Elaboramos",
        items: [
          item(
            "pgrs",
            "Plano de Gerenciamento de Resíduos Sólidos (PGRS)",
            [N, I, E],
            "Plano de resíduos (PGRS)",
          ),
          item("pgrss", "Plano de Gerenciamento de Resíduos Sólidos da Saúde (PGRSS)", [N]),
          item(
            "pgrcc",
            "Plano de Gerenciamento de Resíduos Sólidos da Construção Civil (PGRCC)",
            [C, I],
            "Resíduos da construção (PGRCC)",
          ),
          item("pmgirs", "Plano Municipal de Gestão Integrada de Resíduos Sólidos (PMGIRS)", [I]),
          item(
            "classificacao",
            "Classificação de Resíduos e Substâncias Perigosas",
            [N, C],
            "Classificação de resíduos",
          ),
          item("inventario-residuos", "Inventário de Resíduos Sólidos", [N, C, I]),
        ],
      },
    ],
  },
  {
    id: "topografia",
    name: "Topografia, Cartografia e Geodésia",
    summary: "Levantamentos de campo com bases georreferenciadas.",
    paragraphs: [
      "A In Natura Soluções Ambientais possui serviços técnicos especializados em obter resultados precisos para a implantação de novos empreendimentos.",
      "Contamos com equipamentos de alta precisão, equipe especializada e as mais atualizadas bases georreferenciadas. São esses os fatores que garantem o compromisso da In Natura com a qualidade dos serviços de geoprocessamento, cartografia, topografia e geodésia.",
    ],
    groups: [
      {
        title: "Projetos e estudos",
        items: [
          item(
            "planialtimetrico",
            "Levantamentos topográficos planialtimétricos",
            [I, E, C],
            "Topografia planialtimétrica",
          ),
          item(
            "cadastral",
            "Levantamentos topográficos cadastrais de áreas urbanas e rurais",
            [I, E, C],
          ),
          item("nivelamento", "Nivelamento geométrico", [I, C]),
          item(
            "locacao",
            "Locação de lotes, de linhas, de nivelamento e de furos de sondagem e obras civis",
            [C, I, E],
            "Locação de obras",
          ),
          item("demarcacao", "Demarcação de áreas urbanas e rurais", [I, E, C]),
          item("apoio-arqueologia", "Implantação de pontos de apoio para arqueologia", [E, I]),
          item("coordenadas-ibge", "Transporte de coordenadas IBGE para o sítio", [I, E]),
          item("topobatimetria", "Topobatimetria", [I, E]),
          item(
            "aneel",
            "Serviços topográficos de campo e elaboração de plantas com base nas diretrizes da ANEEL relativas a estudos e projetos",
            [E],
            "Topografia nas diretrizes da ANEEL",
          ),
          item(
            "car-comunidades",
            "Cadastro ambiental rural de indígenas, quilombolas e comunidades (CAR)",
            [I, E],
          ),
        ],
      },
    ],
  },
  {
    id: "socioambiental",
    name: "Socioambiental",
    summary: "Relação do empreendimento com a comunidade.",
    paragraphs: [
      "A responsabilidade social tem se tornado estratégica para o desenvolvimento sustentável, sendo fundamental uma gestão eficaz no ambiente onde novos projetos serão desenvolvidos.",
      "Possuir uma gestão ética, transparente e respeitando a legislação garante um bom relacionamento com a comunidade, de maneira a conciliar o empreendimento com todas as partes envolvidas.",
    ],
    groups: [
      {
        title: "Projetos e estudos",
        items: [
          item(
            "diagnostico-socio",
            "Elaboração de diagnósticos socioeconômicos",
            [I, E],
            "Diagnóstico socioeconômico",
          ),
          item("projetos-sociais", "Elaboração, implantação e gestão de projetos sociais", [
            I,
            E,
            N,
          ]),
          item(
            "programas-condicionantes",
            "Elaboração e execução dos programas vinculados às condicionantes socioambientais",
            [I, E, N],
          ),
          item("valorizacao-historica", "Programas de valorização histórica municipal", [I, E]),
          item("comunicacao-social", "Programa de comunicação social", [I, E, C]),
          item("educacao-ambiental", "Programa de educação ambiental", ALL),
          item("educacao-saude", "Programa de educação para a saúde", [I, E, N]),
          item("plano-compromisso", "Plano de compromisso do empreendimento", [I, E]),
          item("extrativismo", "Programa de extrativismo", [E, I]),
          item("empreendedorismo", "Programa de fomento ao empreendedorismo", [I, E]),
          item("responsabilidade-social", "Elaboração de programas de responsabilidade social", [
            N,
            E,
            I,
          ]),
        ],
      },
    ],
  },
  {
    id: "geologia",
    name: "Geologia e Meio Físico",
    summary: "Solo, água subterrânea e áreas contaminadas.",
    paragraphs: [
      "A geologia ambiental engloba diversas ferramentas capazes de analisar e planejar a ocupação das áreas direta e indiretamente afetadas pelo empreendimento, levantando riscos e minimizando os impactos ao ambiente.",
    ],
    groups: [
      {
        title: "Projetos e estudos",
        items: [
          item("areas-contaminadas", "Avaliação de áreas potencialmente contaminadas", [N, C, I]),
          item("auditorias-geologia", "Auditorias", ALL),
          item("pericia-geologia", "Perícia ambiental", ALL),
          item(
            "acompanhamento",
            "Acompanhamento ambiental e assessoria ambiental",
            ALL,
            "Acompanhamento ambiental de obras",
          ),
          item(
            "hidrogeologia",
            "Serviços de hidrogeologia e outorga para aproveitamento de recursos hídricos",
            ALL,
          ),
          item("laudos", "Laudos geológicos, geotécnicos e hidrogeológicos", [I, E, C]),
          item("nascentes", "Identificação de nascentes", [C, I, E]),
          item("permeabilidade", "Ensaio de permeabilidade", [C, N, I]),
          item("sondagens", "Sondagens", [C, I, E]),
          item("pocos", "Instalação de poços de monitoramento", [N, C, I]),
          item(
            "exploracao-mineral",
            "Serviços de apoio a processos de exploração mineral junto ao DNPM: requerimento de áreas e relatório final de pesquisa",
            [I],
          ),
          item(
            "pesquisas-geologicas",
            "Elaboração, gerenciamento e execução de projetos de pesquisas geológicas",
            [I, E],
          ),
          item("geofisica", "Serviços de sondagem e investigações geofísicas", [I, E, C]),
          item(
            "modelagem-geologica",
            "Modelagem geológica e geoquímica por métodos computacionais, estudos estatísticos e geoestatísticos e avaliação de reservas e teores",
            [I],
          ),
        ],
      },
    ],
  },
];

export const allItems: ServiceItem[] = services.flatMap((service) =>
  service.groups.flatMap((group) => group.items),
);

export const itemById = new Map(allItems.map((entry) => [entry.id, entry]));

/** Nome curto do subitem para chips, resumo e mensagem de WhatsApp. */
export function itemLabel(id: string) {
  const entry = itemById.get(id);
  return entry ? (entry.short ?? entry.label) : id;
}
