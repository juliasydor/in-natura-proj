# In Natura Soluções Ambientais: nova landing page

Proposta de redesign do site [innaturasa.com.br](https://innaturasa.com.br). Todo o conteúdo do
site atual foi mantido e somado aos pedidos do briefing: indicadores, serviços por segmento,
simulador de orçamento, cases, clientes e blog.

**Fase atual: só design.** Os formulários validam os campos e mostram a tela de sucesso, mas
**não enviam nada**. O ponto único de integração é `src/lib/leads/submitLead.ts`.

## Rodar

Requer Node 22.

```bash
npm install
npm run dev        # http://localhost:3000
```

| Comando             | O que faz                                     |
| ------------------- | --------------------------------------------- |
| `npm run build`     | Gera a versão de produção                     |
| `npm start`         | Serve a versão de produção                    |
| `npm test`          | Testes de lógica e de integridade do conteúdo |
| `npm run typecheck` | Tipos                                         |
| `npm run lint`      | ESLint                                        |

## Publicar na Vercel

Importe o repositório e aceite as opções padrão. Nenhuma variável é obrigatória.

**A prévia fica fora do Google.** Sem configuração, o site responde `noindex` e o `robots.txt`
bloqueia tudo, para não concorrer com o site atual. No lançamento oficial, defina a variável
abaixo e publique de novo (ela entra no build):

```
NEXT_PUBLIC_SITE_INDEXABLE=true
```

Com ela, o endereço canônico passa a ser `https://innaturasa.com.br`.

## Editar o conteúdo

Os textos ficam em `src/content`, separados do layout.

| Para…                              | Edite                                                                                     |
| ---------------------------------- | ----------------------------------------------------------------------------------------- |
| Incluir um case                    | `cases.ts`, com a imagem em `public/images/cases`                                         |
| Incluir um post                    | `posts.ts`, do mais recente para o mais antigo, com a imagem em `public/images/blog`      |
| Pôr o logo de um cliente           | campo `logo` em `clients.ts` (ex.: `/images/clientes/copel.svg`); sem ele, aparece o nome |
| Mudar telefone, WhatsApp, endereço | `site.ts`                                                                                 |
| Mudar indicadores                  | `stats.ts`                                                                                |
| Serviços e seus segmentos          | `services.ts`; os destaques de cada segmento ficam em `segments.ts`                       |
| Recomendações do simulador         | `simulator.ts`                                                                            |

Depois de editar, `npm test` acusa id inexistente, imagem faltando e post fora de ordem.

## Código

Next.js (App Router), React, TypeScript, Tailwind CSS, React Three Fiber e Motion.

```
src/
  app/          rota, metadados, sitemap, robots
  content/      conteúdo oficial tipado
  components/
    atoms/      peças sem regra de negócio
    molecules/  combinações de átomos
    organisms/  seções da página
    templates/  ordem das seções
    scene/      a cena 3D, com a mesma divisão
  lib/          regras puras, com testes
  store/        estado do simulador e do filtro de serviços
```

Cada componente tem sua pasta. Átomos não importam moléculas, e moléculas não importam
organismos. `node scripts/gen-index.mjs` cria o `index.ts` das pastas novas.

### A cena 3D

`StoryFrame` transforma a rolagem em um número de 0 a 1 (`lib/story.ts`), e cada peça da cena
aparece no seu trecho dessa linha do tempo pelo átomo `Stage`. A cena não carrega com movimento
reduzido, sem WebGL ou em aparelho com pouca memória. Nesses casos, e se o WebGL cair, entra
`public/images/terreno-poster.webp`, capturada da própria cena: se o terreno mudar, refaça essa
imagem e `src/app/opengraph-image.jpg`.

A cena é só para telas a partir de 1024px. No celular e no tablet ela nem é baixada: a abertura
usa `HeroMosaic` (fotos dos cases e os quadrados do logo) e os segmentos usam `SegmentPicker`.

## A confirmar com a In Natura

- Número oficial de WhatsApp (hoje usa o telefone fixo do site).
- Logos dos clientes e autorização para exibir.
- Relação entre serviços e segmentos, e as recomendações do simulador: proposta nossa, o site
  atual não traz essa informação.
- "+15 anos" (briefing) ou "16/17 anos" (selo do site atual).
- E-mail do comercial que vai receber os pedidos, para a fase de servidor.
