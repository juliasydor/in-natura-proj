# Landing page In Natura — design

Data: 09/12/2026 · Branch: `feat/landing-design` · Commits em nome de `julia-sydor`

## 1. Intenção e porquê

A In Natura Soluções Ambientais (Curitiba–PR, desde 2009) quer modernizar o site
institucional (innaturasa.com.br). A empresa **ainda está avaliando propostas antes de
contratar**. Esta fase entrega **só o design**: uma landing page em Next.js, navegável e
animada, que mostre ao cliente como o site novo ficaria com todo o conteúdo atual e todos os
pedidos do briefing. O servidor (envio de formulários, painel do blog) fica para depois da
contratação.

A página precisa:

- impressionar na apresentação: visual inovador e tecnológico, com animações guiadas pela
  rolagem, inspiradas no reel de referência (um objeto 3D que se monta conforme a pessoa rola,
  sobre fundo branco);
- continuar com cara de empresa de meio ambiente;
- já nascer com código de produção (componentes atômicos, conteúdo separado), porque, se o
  projeto for contratado, esta base vira o site real.

Fontes de conteúdo:

- `docs/conteudo/inventario-site-atual.md`: todo o texto oficial do site atual.
- Briefing do cliente: seções 2.1 a 2.8 e 3, resumidas na seção 3 deste documento.

## 2. Objetivos, não-objetivos e anti-objetivos

**Objetivos**

1. Uma landing page única (`/`) com todo o conteúdo do site atual e os pedidos do briefing,
   em pt-BR.
2. Uma cena 3D (React Three Fiber) de terreno que se monta com a rolagem e conta os 4
   segmentos de atuação.
3. Todos os fluxos pedidos funcionando na tela, sem servidor:
   - simulador de orçamento com 4 passos, resumo e tela de sucesso;
   - formulário de contato com validação e tela de sucesso;
   - botão de WhatsApp.
4. Responsiva: celular (360px), tablet (768px) e desktop (1280–1920px).
5. Rápida e boa para buscadores:
   - o texto do topo aparece antes do 3D carregar;
   - metadados, dados estruturados e HTML semântico corretos.
6. Código no padrão atômico (atoms → molecules → organisms → templates), um componente por
   pasta. Os textos ficam em arquivos de dados tipados, separados dos componentes.

**Não-objetivos (ficam para a fase de servidor)**

- Envio real de e-mail ou integração com o comercial.
- Painel administrativo (CMS) do blog.
- Páginas internas: post do blog, página de cada segmento, serviço ou case.
- Analytics, banner de cookies (LGPD) e deploy. A pessoa desenvolvedora publica a prévia
  na Vercel (seção 13a).

**Anti-objetivos (falha, mesmo que "funcione")**

- Parecer um template genérico de SaaS ou site escuro de tecnologia sem relação com meio
  ambiente.
- O 3D atrasar o texto, travar a rolagem ou esquentar o celular.
- Inventar fatos: depoimentos, números, clientes ou prazos que não estão no site nem no
  briefing.
- Qualquer botão de orçamento em outra cor que não laranja.

## 3. Mapa do briefing: o que cada pedido vira

| Pedido do cliente | Nesta fase (design) | Na fase de servidor |
|---|---|---|
| 2.1 Apresentação institucional + indicadores | Abertura com o Terreno vivo + faixa de indicadores animada (+15 anos, +1.000 projetos, +600 clientes, +40 indústrias) + seção Sobre | — |
| 2.2 Segmentos com mais serviços | Capítulos do terreno: cada segmento com texto e lista de serviços | Página própria por segmento |
| 2.3 Serviços por segmento, navegação intuitiva | Explorador de serviços com filtro por segmento e detalhe completo | Página própria por serviço |
| 2.4 Formulário interativo / simulador | Simulador em 4 passos com recomendação automática, resumo e sucesso simulado | Envio ao e-mail do comercial (+ CRM, se quiserem) |
| 2.5 Clientes e parceiros | Faixa de marcas em movimento | Logos oficiais enviados pelo cliente |
| 2.6 Cases de sucesso, novos no futuro | Carrossel com os 4 cases e detalhe completo, alimentado por lista de dados | Cases cadastrados pelo painel |
| 2.7 WhatsApp, contato, orçamento, integração por e-mail | Botão flutuante de WhatsApp, formulário de contato, botões laranja de orçamento | Envio por e-mail (ex.: Resend ou SMTP) |
| 2.8 Blog gerenciável pela equipe | Seção com os 12 posts reais, filtro por categoria, links para os posts atuais | CMS (sugestão: Payload ou Sanity) + páginas de post |
| 3. Responsivo, desempenho, SEO, gestão de conteúdo | Tudo, menos a gestão (o conteúdo já fica em dados separados, pronto para o CMS) | Painel de conteúdo |

## 4. Abordagens consideradas para a cena 3D

1. **3D real com React Three Fiber** (escolhida). Os modelos são low-poly, feitos com formas
   simples em código. A câmera gira e aproxima de cada segmento conforme a rolagem, com luz e
   sombra reais. É a mais próxima do reel e a que entrega o "tecnológico".
   - Custo: cerca de 600 KB de JavaScript a mais. Resolvido com carregamento tardio e uma
     imagem de reserva.
2. **Ilustração 2.5D em SVG animada pela rolagem.** Mais leve e mais rápida de fazer, mas
   presa a um ângulo fixo. Parece ilustração, não objeto. Descartada pelo pedido de algo
   "inovador".
3. **Vídeo renderizado em Blender, rodado quadro a quadro pela rolagem (como a Apple faz).**
   Descartada: exige modelagem 3D profissional e centenas de imagens pesadas.

Escolhida a 1. A direção visual "Terreno vivo" foi escolhida entre três
(as outras eram "Quatro elementos" e "Mapa técnico"). Do "Mapa técnico", aproveitamos as
curvas de nível como textura em seções secundárias.

**Referências visuais**

- **O reel** (instagram.com/reel/DgpQhujzhaX): só foi possível ver a capa. Ela mostra um
  notebook com o texto "Websites in 2027" e um site de fundo branco onde um guindaste 3D
  empilha contêineres coloridos.
- **O que se tira dele** é o princípio, não a cena: um objeto 3D que se monta peça por peça
  conforme a rolagem, sobre fundo branco limpo, com o texto mudando junto. A coreografia fina
  (quanto de rolagem por passo, se as peças caem, sobem ou deslizam) é do builder, dentro da
  linha do tempo da seção 8.
- **As prévias aprovadas** estão em `docs/superpowers/previews/`:
  - `direcao-visual.html`: as três direções; a aprovada é a "A · Terreno vivo";
  - `estrutura-pagina.html`: a ordem das seções.
- **As prévias valem para composição e clima. Quando divergirem deste documento, vale o
  documento.** Exemplo: na prévia, o botão "Simular meu orçamento" está verde-escuro e os
  botões laranja têm texto branco. O correto é laranja com texto `ink` (seções 5 e 6).

## 5. Decisões já tomadas

- **Só design agora.** Formulários validam e mostram sucesso, mas não enviam nada.
- **Direção visual "Terreno vivo".** Um bloco de terreno 3D (rocha, solo, grama, rio) se monta
  e recebe os 4 segmentos, com etiquetas técnicas apontando serviços.
- **Implementação em React Three Fiber.**
- **Todo botão de orçamento é laranja** ("Simular orçamento", "Solicitar orçamento" e
  variações), em qualquer seção.
- **Blog com os artigos reais do site, como estão.**
- **Cores:** verde principal, fundo branco, laranja como cor de assinatura.
- **Stack:** Next.js, padrão atômico, cada componente na sua unidade.
- **Ordem das seções:** a da seção 7, aprovada na prévia de estrutura.

## 6. Sistema visual

### Cores (tokens no `@theme` do Tailwind)

| Token | Valor | Uso |
|---|---|---|
| `green-50` | `#F1F8EC` | fundos suaves |
| `green-100` | `#DCEFD2` | chips, realces |
| `green-300` | `#8FCA72` | ilustração, grama clara |
| `green-500` | `#4F9A2F` | **verde principal** (marca) |
| `green-700` | `#2F641D` | texto verde, links, botão secundário |
| `green-900` | `#12300D` | títulos em fundo claro, rodapé |
| `orange-500` | `#F28C30` | **laranja de assinatura**: botões de orçamento, destaques |
| `orange-600` | `#DB741A` | hover do laranja |
| `orange-100` | `#FDE8D3` | fundos de destaque |
| `earth-700` | `#4A3527` | marrom do logo (solo) |
| `sky-500` | `#5B8FD9` | água (rio, ilustração) |
| `ink` | `#14201A` | texto principal |
| `muted` | `#5D6B61` | texto secundário |
| `line` | `#E3E8E4` | bordas |
| `surface` | `#F6F8F5` | seções alternadas |
| `white` | `#FFFFFF` | fundo padrão |

Botão laranja: fundo `orange-500` com **texto `ink`**. Branco sobre esse laranja tem
contraste 2,4:1 (reprova acessibilidade); `ink` tem cerca de 7:1. O botão de WhatsApp usa o
verde oficial do WhatsApp (`#25D366`), para ser reconhecido na hora.

### Tipografia (via `next/font`)

- **Space Grotesk** (400–700): títulos e interface. Títulos grandes com tracking negativo
  (−0,03em).
- **JetBrains Mono** (400–500): rótulos técnicos, eyebrows, números de capítulo, etiquetas da
  cena 3D, coordenadas.
- **Corpo de texto:** fica a cargo do builder (Space Grotesk ou uma sans de leitura que
  combine). Mínimo de 16px no celular.

### Forma e textura

- **Forma:**
  - cantos de 16–24px nos cards e botões em pílula;
  - sombras suaves e baixas;
  - menu de vidro fosco (`backdrop-blur`).
- **Textura:** curvas de nível em SVG (herdadas do "Mapa técnico") no fundo dos cases, do
  contato e do simulador, em verde a 8–15% de opacidade, desenhando-se ao entrar na tela.
- **Detalhes técnicos:** rótulos mono em caixa alta pequena, numeração de capítulos ("01 /
  04"), coordenadas da sede (25°25'S 49°16'W) como assinatura no rodapé.

### Movimento

- Easing padrão `cubic-bezier(.2,.8,.2,1)`.
- **Revelação de blocos:** surgem com fade e subida de 24px ao entrar na tela, com escalonamento
  de 60ms.
- **Indicadores:** contam do zero ao entrar na tela.
- **Clientes e especialidades:** faixas contínuas (marquee) que pausam no hover.
- **Botões laranja:** leve efeito magnético no hover, só no desktop.
- **Rolagem suave:** Lenis no desktop; no celular, a rolagem nativa.
- **`prefers-reduced-motion`:** sem marquee, sem contagem (mostra o número final), sem
  rolagem suave, e a cena 3D vira imagem estática (seção 8.6).

## 7. Estrutura da página (ordem aprovada)

Âncoras: `#inicio`, `#segmentos`, `#sobre`, `#servicos`, `#simulador`, `#cases`, `#clientes`,
`#blog`, `#contato`.

0. **Menu fixo**
   - Itens: logo, Sobre, Segmentos, Serviços, Cases, Blog, Contato, e o botão laranja
     "Solicitar orçamento" (leva a `#simulador`).
   - Ganha fundo de vidro depois de 24px de rolagem e marca a seção atual.
   - No celular, vira menu em tela cheia, com o botão laranja fixo no rodapé do menu.
1. **Abertura: Terreno vivo** (`#inicio`)
   - Coluna de texto:
     - eyebrow "Desde 2009 · atuação nacional";
     - h1 (única da página);
     - resumo de quem é a In Natura (texto de "Sobre nós", condensado);
     - botão laranja "Simular meu orçamento" e botão secundário "Ver segmentos".
   - Proposta de h1: "Do solo ao céu, soluções ambientais para cada etapa do seu projeto."
     Título final é do builder, sem inventar fatos.
   - Ao lado, a cena 3D faz a introdução automática no carregamento: as camadas caem e o rio se
     desenha, em cerca de 1,2s.
2. **Segmentos** (`#segmentos`). A cena continua fixa e a rolagem conduz 4 capítulos (seção 8).
   - Cada capítulo traz o painel de texto com:
     - "0X / 04" e o nome do segmento;
     - o texto oficial do segmento;
     - de 6 a 10 serviços em chips;
     - "Ver serviços" (rola até `#servicos` com o filtro do segmento);
     - o botão laranja "Simular orçamento para [segmento]" (abre o simulador com o segmento
       já escolhido).
   - Um indicador vertical mostra os 4 capítulos e permite pular entre eles.
3. **Indicadores**
   - Os quatro números do briefing, com contagem.
   - Selo de experiência redesenhado em SVG com "+15 anos". Não usar o PNG "16 anos".
   - Linha de apoio: "Desde 2009 · Curitiba–PR · atuação em todo o território nacional".
4. **Sobre** (`#sobre`)
   - Texto de "Sobre nós" e a lista de empreendimentos atendidos.
   - Missão, visão e propósito em 3 cards.
   - Os 6 valores em grade, com ícone de linha.
   - As 16 especialidades em marquee.
   - Faixa "Time In Natura" com as 25 pessoas (foto, nome, cargo), rolagem horizontal
     arrastável.
5. **Serviços** (`#servicos`)
   - Filtro por segmento: Todos, Infraestrutura, Energia, Indústria e Serviços, Construção
     Civil.
   - Lista dos 8 serviços à esquerda e detalhe do serviço ativo à direita: os textos oficiais e
     todos os subitens agrupados ("Projetos e estudos", "Processos administrativos",
     "Elaboramos").
   - No celular, vira acordeão.
   - Botão laranja "Simular orçamento" no detalhe.
6. **Simulador de orçamento** (`#simulador`): seção 9.
7. **Cases** (`#cases`)
   - Os 4 cases em cards horizontais arrastáveis, cada um com imagem, cliente, tipo de serviço
     e 2 ou 3 números de destaque tirados do texto (seção 10).
   - Clicar abre um painel lateral com o texto completo e a lista de entregas.
   - Fundo com curvas de nível.
8. **Clientes e parceiros** (`#clientes`)
   - Marquee de marcas em texto estilizado (wordmarks): COPEL, SCPar Porto de Imbituba,
     Aeroporto Santos Dumont, CCR, Chesf, Nuseed, Município de Assaí, Gestamp, Neodent,
     ClearCorrect, EDP.
   - Os dados aceitam `logo?: string`; com o logo oficial, ele substitui o texto.
9. **Blog** (`#blog`)
   - Filtro por categoria: Todos, Institucional, Técnico, Legislação.
   - Post em destaque (o mais recente da categoria) e lista com os demais.
   - Cada post tem imagem, categoria, data, título e resumo, e abre a URL original em nova aba.
   - Link "Ver todos os artigos" para `https://innaturasa.com.br/blog-2/`.
10. **Contato** (`#contato`)
    - Formulário com nome, e-mail, telefone, empresa, assunto (Orçamento / Informações /
      Outro), mensagem e consentimento LGPD.
    - Ao lado: endereço, telefone, e-mail, redes e um "cartão de mapa" estilizado (curvas de
      nível + pino na sede) com link "Abrir no Google Maps".
    - Não usar iframe do Maps, que é pesado.
11. **Rodapé**
    - Logo, menu, contato, redes, coordenadas da sede e "© In Natura Soluções Ambientais".
- **Sempre visível:** botão flutuante de WhatsApp, no canto inferior direito. No celular, ele
  sobe quando o rodapé do menu aberto aparece.

## 8. Cena 3D "Terreno vivo"

### 8.1 Montagem

- A seção `#inicio` + `#segmentos` é um bloco alto (desktop: cerca de 600vh).
- O `<Canvas>` fica `position: sticky` ocupando a viewport.
- O progresso de rolagem desse bloco (0→1) é medido no DOM (Motion `useScroll`) e lido na cena
  dentro de `useFrame`, sem re-render do React.
- A câmera e todas as animações são funções do progresso, com amortecimento. Rolar para trás
  desmonta.

### 8.2 Linha do tempo

| Progresso | Acontece | Câmera |
|---|---|---|
| carregamento | intro automática: rocha, solo e grama caem no lugar | isométrica, três-quartos |
| 0,00–0,15 | rio se desenha, árvores brotam (instanciadas), nuvens leves passam | aproxima levemente |
| 0,15–0,35 | **Infraestrutura:** rodovia com carros, porto com guindaste e contêineres (aceno ao reel), etiquetas "EIA/RIMA", "Outorgas", "Monitoramento de obras" | gira para o quadrante da infraestrutura |
| 0,35–0,55 | **Energia:** aerogeradores girando, torre de transmissão com cabos, painéis solares; etiquetas "AAI", "PACUERA", "Recuperação de APP" | gira para o quadrante da energia |
| 0,55–0,75 | **Indústria e Serviços:** fábrica com chaminé cujas partículas saem cinza e ficam verde-claras ao passar pelo filtro; tanques circulares de ETE; etiquetas "ISO 14001", "Efluentes", "Emissões" | gira para a indústria |
| 0,75–0,92 | **Construção Civil:** prédio sobe andar por andar com grua; etiquetas "PGRCC", "EIV/PGT", "Sondagens" | gira para a construção |
| 0,92–1,00 | câmera recua e mostra o diorama completo, todas as etiquetas, convite ao simulador | vista geral |

### 8.3 Visual

- Low-poly, `flatShading`, materiais de cor sólida tirados dos tokens.
- Fundo branco, com névoa branca leve para fundir a base.
- Luz ambiente mais uma direcional com sombras suaves (`ContactShadows` sob o bloco).
- Corte lateral do terreno mostrando as camadas (rocha, solo, grama), como na prévia aprovada.

### 8.4 Etiquetas

- HTML ancorado em pontos 3D (`@react-three/drei` `<Html>`).
- Pílula branca com borda verde (laranja nos destaques), texto mono e linha-guia até o ponto.
- São acessíveis: o mesmo conteúdo está no painel de texto do capítulo.

### 8.5 Desempenho

- A cena é importada com `next/dynamic` e `ssr: false`, depois que a página fica interativa.
- `dpr` limitado a `[1, 1.75]`.
- Árvores e contêineres com `InstancedMesh`.
- A cena pausa (`frameloop="demand"`) quando sai da tela.
- Nenhum modelo externo: tudo vem de geometrias primitivas.

### 8.6 Reserva (fallback)

Mostra a imagem `public/images/terreno-poster.webp` (captura do diorama completo, gerada da
própria cena) quando:

- não há WebGL;
- `prefers-reduced-motion` está ativo;
- é um aparelho fraco: tela de toque com `navigator.deviceMemory` informado e `<= 2`, ou
  `<= 4` com `hardwareConcurrency <= 4`. Não usar só o número de núcleos: o Safari do iPhone
  informa poucos núcleos por privacidade e não informa memória, então iPhones cairiam na
  imagem parada sem necessidade;
- a cena falha ao abrir ou perde o contexto WebGL.

Nesse caso, os 4 capítulos viram blocos empilhados normais (texto + chips), sem sticky.

### 8.7 Celular

- O canvas ocupa os 55% de cima da tela, fixo; o painel de texto rola por baixo.
- Mostra no máximo 2 etiquetas por capítulo.
- Bloco mais curto (cerca de 450vh).

## 9. Simulador de orçamento

- **Passo 1 · Segmento:** 4 cards (Infraestrutura, Energia, Indústria e Serviços, Construção
  Civil) mais "Ainda não sei".
- **Passo 2 · Necessidade** (escolha única), mais UF/município (opcional) e prazo (Imediato /
  Até 3 meses / Planejando):
  - Licenciar um novo empreendimento ou ampliação
  - Renovar ou regularizar uma licença
  - Atender condicionantes ou uma fiscalização
  - Implantar sistema de gestão / certificação ISO 14001
  - Gerenciar resíduos, efluentes ou emissões
  - Estudos técnicos de campo (topografia, geologia, fauna e flora)
  - Outra necessidade (campo de texto)
- **Passo 3 · Serviços recomendados:**
  - chips já marcados pela regra de recomendação abaixo;
  - a pessoa pode marcar e desmarcar qualquer serviço do catálogo, agrupado pelos 8 serviços;
  - frase curta de "por que recomendamos".
- **Passo 4 · Contato:** nome, empresa, e-mail, telefone/WhatsApp, mensagem (opcional) e
  consentimento LGPD (obrigatório).
- **Resumo e envio:**
  - O resumo é editável e cada bloco volta ao passo dele.
  - "Enviar solicitação" (laranja) simula envio de 1,2s e mostra a tela de sucesso: "Recebemos
    sua solicitação. Nossa equipe comercial vai entrar em contato." Não prometer prazo.
  - A tela de sucesso também mostra um resumo e o botão "Falar agora no WhatsApp", com mensagem
    pré-preenchida com o resumo.
- **Comportamento:**
  - Barra de progresso dos 4 passos; transições laterais entre passos (Motion
    `AnimatePresence`).
  - Validação por passo (Zod + React Hook Form). Não avança sem os campos obrigatórios.
  - Ao lado (desktop) ou em cima (celular), um mini-diorama em SVG 2.5D, não um segundo canvas
    WebGL, acende o quadrante do segmento escolhido.
  - Abre com segmento já escolhido quando vem de um botão de capítulo: `#simulador` + estado
    global leve (contexto React ou store Zustand).
  - O envio passa por `lib/leads/submitLead.ts`, uma interface com implementação simulada. Na
    fase de servidor, só essa função muda.

**Regra de recomendação** (decisão de design; não existe tabela pronta do cliente).

Não há uma tabela de 35 células escrita à mão. A recomendação é a interseção de duas listas
que já existem nos dados:

`recomendados = itensDaNecessidade[necessidade] ∩ itensDoSegmento[segmento]`

- `itensDaNecessidade` vive em `simulator.ts`: para cada necessidade, a lista de ids de
  subitens do catálogo de serviços.
- `itensDoSegmento` é a relação serviços × segmentos da seção 10.
- **"Ainda não sei"** como segmento: usa só `itensDaNecessidade`.
- **"Outra necessidade":** nada vem pré-marcado e o catálogo aparece aberto para a pessoa
  escolher.
- **Interseção vazia:** recorre a `itensDaNecessidade`.
- **Limite:** no máximo 6 pré-marcados, na ordem da lista da necessidade.
- **"Por que recomendamos":** uma frase por necessidade, não por célula. Ex.: "Para licenciar
  um novo empreendimento em Energia, estes são os estudos e licenças mais pedidos pelos
  órgãos ambientais."
- Os dados ganham o comentário `// validar com a In Natura`, e a lógica fica em
  `lib/recommend.ts`, coberta por teste.

Base de `itensDaNecessidade` (ids apontam para subitens reais do inventário):

| Necessidade | Itens |
|---|---|
| Licenciar novo empreendimento ou ampliação | Estudos de viabilidade prévio, EIA/RIMA, AAI, LP/LI/LO, RAS/RAP/RCA, EIV e PGT, Outorgas, Inventário de fauna e flora |
| Renovar ou regularizar licença | LO, LOR, LAR, Estudos ambientais para regularização, RADA, Defesa técnica ambiental |
| Atender condicionantes ou fiscalização | PBA/PCA/PRAD, Monitoramento da qualidade do ar e água, Automonitoramento, Auditoria compulsória, Defesa técnica ambiental, Perícias ambientais |
| Sistema de gestão / ISO 14001 | SGA ISO 14001, Programa Ambiental de Melhoria Contínua, Auditoria Ambiental Interna, Auditoria Compulsória, Treinamentos |
| Resíduos, efluentes ou emissões | PGRS/PGRCC, Classificação de Resíduos, Projetos de ETEI/ETES/ETA, Automonitoramento, Declaração de Carga Poluidora, Programa de Monitoramento de Emissões, IGEE |
| Estudos técnicos de campo | Levantamento planialtimétrico, Topobatimetria, Sondagens, Poços de monitoramento, Identificação de nascentes, Inventário e monitoramento de fauna e flora |

## 10. Conteúdo e dados

- Todo texto vem de `src/content/*.ts`, com tipos em `src/content/types.ts`.
- Os componentes não têm texto de negócio fixo no código, só rótulos de interface.

Arquivos:

| Arquivo | Conteúdo |
|---|---|
| `site.ts` | nome, contatos, endereço, redes, coordenadas, WhatsApp, URLs |
| `stats.ts` | os 4 indicadores |
| `about.ts` | sobre, missão, visão, propósito, valores, especialidades |
| `team.ts` | 25 pessoas (nome, cargo, foto) |
| `segments.ts` | 4 segmentos: id, nome, texto oficial, ids dos serviços em destaque, etiquetas da cena |
| `services.ts` | 8 serviços: id, nome, textos, grupos de subitens; cada subitem com id e lista de segmentos onde se aplica |
| `simulator.ts` | necessidades, prazos e a tabela de recomendações |
| `cases.ts` | 4 cases: cliente, título, resumo, texto, entregas, destaques numéricos, imagem, data |
| `clients.ts` | marcas (nome, `logo?`) |
| `posts.ts` | 12 posts: título, data, categoria, resumo, imagem, URL |

**Serviços por segmento.** O site não tem essa relação; montá-la a partir dos subitens
existentes. Tudo que for inferência leva o comentário `// validar com a In Natura`. Base
mínima:

- **Infraestrutura:** EIA/RIMA, LP/LI/LO, PBA/PCA/PRAD, EIV e PGT, outorgas, inventário de
  fauna e flora, monitoramento ambiental de obras (case CCR), topografia e topobatimetria,
  sondagens, programas socioambientais, PGRCC.
- **Energia:** AAI, EIA/RIMA, PACUERA, PBA, recuperação de APP/PRAD (post Chesf),
  monitoramento ambiental de obras (case COPEL), topografia ANEEL, pontos de apoio para
  arqueologia, fauna e flora, programas socioambientais.
- **Indústria e Serviços:** SGA ISO 14001, auditorias interna e compulsória, LO/LOR,
  efluentes (ETEI, automonitoramento, declaração de carga poluidora), emissões (IGEE,
  monitoramento), PGRS e classificação de resíduos, investigação de passivo ambiental.
- **Construção Civil:** LP/LI/LO e LAS, EIV/PGT, corte e aterro, PGRCC, topografia e locação
  de obras, sondagens e ensaio de permeabilidade, identificação de nascentes, redução de ruído
  ambiental, autorizações ambientais.

**Categorias do blog:**

- **Institucional:** Confraternização 2022 e 2021, as duas Academias de Espartanos, Start
  2022, Melhoria contínua, Visita a Nuseed.
- **Técnico:** Investigação de Passivo Ambiental, Recuperação de APP, Consulta Pública do PMAU,
  ODS.
- **Legislação:** Nova legislação – Resíduos Perigosos.

**Destaques numéricos dos cases** (só números que estão no texto):

- COPEL: 15 meses; mais de 20 aspectos ambientais; Licença de Operação aprovada.
- Porto de Imbituba: 18 meses; 4 etapas; 30 dias de amostragem em 5 pontos.
- Santos Dumont: 4 auditores; condicionantes da LO (INEA); DZ-056.R-3.
- CCR: 4 rodovias (BR-277, BR-376, PR-151, BR-373); vistoria mensal.

**Imagens.** Baixar as imagens oficiais (logo, favicon, cases, blog, fotos do time) para
`public/images/...`, preferindo a versão sem sufixo de tamanho (`-300x300`) quando existir, e
servir com `next/image`. O logo em PNG também vai para o menu, e o builder pode redesenhar o
símbolo dos 4 quadrados em SVG para os detalhes.

**WhatsApp.** O site não tem número. Usar `site.ts → whatsapp: "554133592432"` (o fixo
oficial), com o comentário `// PROVISÓRIO: confirmar número de WhatsApp com a In Natura`.

## 11. Arquitetura do código

Stack:

- **Base:** Next.js (App Router, versão estável atual), React, TypeScript estrito.
- **Estilo:** Tailwind CSS v4, com tokens no `@theme`.
- **Animação:** Motion; Lenis para a rolagem suave.
- **3D:** `three`, `@react-three/fiber`, `@react-three/drei`.
- **Formulários:** React Hook Form + Zod; Zustand (ou contexto) para o estado do simulador.
- **Ícones:** `lucide-react`.
- **Qualidade:** ESLint + Prettier; Vitest para a lógica.

```
src/
  app/            layout.tsx, page.tsx, globals.css, sitemap.ts, robots.ts, opengraph-image
  components/
    atoms/        Button, Chip, Eyebrow, Heading, Text, Logo, Icon, Input, Textarea, Select,
                  Checkbox, Counter, Avatar, Wordmark, ContourLines, ...
    molecules/    NavLinks, StatCard, ValueCard, ServiceListItem, OptionCard, StepIndicator,
                  FormField, CaseCard, PostCard, TeamCard, ContactItem, ChapterPanel, ...
    organisms/    Header, MobileMenu, HeroTerrain, SegmentsStory, StatsBand, AboutSection,
                  TeamStrip, ServicesExplorer, QuoteSimulator, CasesCarousel, ClientsMarquee,
                  BlogSection, ContactSection, Footer, WhatsAppFloat
    templates/    LandingTemplate
    scene/        (código 3D, carregado tardiamente)
      atoms/      TerrainSlab, River, Tree, Turbine, TransmissionTower, SolarPanel, Factory,
                  Tank, Building, TowerCrane, Container, PortCrane, Road, Car, Label3D
      molecules/  Forest, WindFarm, Port, Highway, IndustrialPlant, ConstructionSite
      organisms/  TerrainDiorama, CameraRig, TerrainCanvas
  content/        (dados — seção 10)
  hooks/          useScrollProgress, useReducedMotion, useWebGLSupport, useActiveSection
  lib/            cn, motion presets, leads/submitLead.ts, recommend.ts (lógica do simulador)
```

Regras:

- Uma pasta por componente: `Componente.tsx` + `index.ts`.
- Átomos não importam moléculas; moléculas não importam organismos.
- Componentes de servidor por padrão; `"use client"` só onde há interação ou animação.

## 12. SEO e acessibilidade

- **Metadados:**
  - `metadata` com título "In Natura Soluções Ambientais | Consultoria e Licenciamento
    Ambiental";
  - descrição a partir do "Sobre nós";
  - canonical `https://innaturasa.com.br` (só quando indexável, seção 13a), `lang="pt-BR"`;
  - Open Graph com imagem gerada (`opengraph-image`);
  - favicon do logo.
- **Busca:** JSON-LD `Organization` + `LocalBusiness` (endereço, telefone, e-mail, `sameAs`
  das redes, `foundingDate: 2009`); `sitemap.ts` e `robots.ts`.
- **Semântica:** uma h1, h2 por seção, `nav`, `main`, `footer`, `section` com
  `aria-labelledby`.
- **Acessibilidade:** foco visível em tudo; menu, painel de case, acordeão e simulador
  operáveis por teclado; contraste AA; textos alternativos nas imagens.

## 13. Verificação

- `npm run build`, `lint` e `typecheck` sem erros.
- Vitest cobre:
  - a recomendação do simulador (`recommend.ts`);
  - os esquemas de validação dos formulários;
  - a integridade dos dados (todo id referenciado existe).
- Capturas com Playwright em 1440, 768 e 375px, de cada seção e de pelo menos 4 momentos da
  cena 3D. Conferir que o texto do topo aparece antes do canvas.
- Lighthouse (mobile) como referência: Acessibilidade ≥ 95, SEO = 100 e Desempenho ≥ 80.
  O 3D é o que mais pesa; se ficar abaixo, ajustar o carregamento antes de cortar efeitos.

## 13a. Hospedagem da prévia

A In Natura vai ver a página por um link: a prévia será hospedada na **Vercel pela pessoa
desenvolvedora**, não por este trabalho. Consequências:

- **Compatível com a Vercel sem ajustes:**
  - nada de servidor customizado;
  - `npm run build` limpo;
  - imagens locais em `public/`;
  - nenhuma variável de ambiente obrigatória.
- **Fora do Google por padrão:**
  - a variável `NEXT_PUBLIC_SITE_INDEXABLE` (padrão: ausente = `false`) controla a
    indexação;
  - com `false`: `robots.ts` responde `Disallow: /` e o `metadata` inclui
    `robots: { index: false, follow: false }`;
  - com `true` (produção futura): indexação normal;
  - o Lighthouse "SEO = 100" é medido com `true`.
- **O canonical aponta para `https://innaturasa.com.br`** só quando indexável; na prévia, sem
  canonical.
- **Celular com o mesmo capricho do desktop.** O cliente vai abrir no próprio celular, então
  a versão de celular da cena (8.7) e a reserva (8.6) não são de segunda classe.
- **Um `README.md` explica:**
  - como rodar localmente;
  - como publicar na Vercel;
  - a variável de indexação;
  - as pendências da seção 15.

## 13b. Ordem de construção e prioridade de corte (decisão de design)

**Ordem:**

1. Base: projeto Next, tokens, átomos, dados.
2. A página inteira funcionando sobre a reserva da cena (pôster + capítulos empilhados).
3. A cena 3D.
4. Polimento.

Assim existe algo apresentável em qualquer ponto do trabalho. A reserva não é trabalho
perdido: ela é obrigatória (seção 8.6).

**Se o tempo apertar, cortar nesta ordem (primeiro o de cima):**

1. Efeito magnético dos botões.
2. Curvas de nível que se desenham (ficam estáticas).
3. Mini-diorama SVG do simulador (fica um ícone por segmento).
4. Partículas da chaminé.
5. Carros na rodovia.

**Não cortar:**

- a cena 3D com os 4 capítulos;
- o simulador completo;
- a reserva para celular fraco e movimento reduzido.

## 14. Fica a cargo do builder

- Os textos de apoio (títulos de seção, microcopy, h1 final), sem inventar fatos.
- Os ícones dos valores e dos serviços.
- O desenho exato dos modelos low-poly e a coreografia fina de cada capítulo, dentro da linha
  do tempo da seção 8.
- A fonte de corpo de texto.
- Os detalhes de layout de cada seção, desde que respeitem a estrutura e o sistema visual.

## 15. Pendências com o cliente (não bloqueiam o design)

- Número oficial de WhatsApp.
- Logos dos clientes e parceiros (e autorização para exibir).
- Validação da relação serviços × segmentos.
- Confirmar "+15 anos" (briefing) ou "16/17 anos" (selo atual).
- Imagem correta do case COPEL (o arquivo atual se chama `utfpr`).
- E-mail do setor comercial (para a fase de servidor).
