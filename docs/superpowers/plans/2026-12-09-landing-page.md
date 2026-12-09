# Landing page In Natura — plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Landing page única em Next.js, só de interface, com a cena 3D "Terreno vivo" guiada pela rolagem, todo o conteúdo atual da In Natura e os pedidos do briefing.

**Architecture:** Páginas e textos são renderizados no servidor a partir de `src/content/*.ts`. A cena 3D é um pacote separado (`components/scene`), carregado tarde, que só lê um número de progresso calculado a partir da posição dos blocos de texto no DOM. Sem 3D, os mesmos blocos de texto viram uma página normal com imagem.

**Tech Stack:** Next.js 16.5, React 19.3, TypeScript estrito, Tailwind v4, Motion 15, Lenis, three 0.187, @react-three/fiber 9, drei 10, React Hook Form + Zod 4, Zustand 5, lucide-react, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-09-landing-page-design.md` (conteúdo em `docs/conteudo/inventario-site-atual.md`)

## Global Constraints

- Todo botão de orçamento usa `<Button variant="quote">`: fundo `#F28C30`, hover `#DB741A`, texto `#14201A`. Nenhuma outra variante leva texto de orçamento.
- Textos de negócio só em `src/content/*.ts`, copiados do inventário. Não inventar números, clientes, depoimentos nem prazos.
- Uma pasta por componente: `Nome/Nome.tsx` + `Nome/index.ts`. Átomo não importa molécula; molécula não importa organismo.
- `"use client"` só onde há interação ou animação.
- Nada de `<iframe>` de mapa, modelo 3D externo, CMS, envio real ou variável de ambiente obrigatória.
- `NEXT_PUBLIC_SITE_INDEXABLE` ausente = `noindex` + `Disallow: /` + sem canonical.
- Commits como `julia-sydor` (já na config local), terminando com `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Sem push.

## Review Focus

1. Clicar em "Simular orçamento para Energia" com o simulador já no meio ou na tela de sucesso: troca o segmento, recalcula as recomendações e volta para a necessidade, sem apagar os dados de contato. (Task 3)
2. Trocar a necessidade depois de editar os serviços: a lista é refeita para a nova necessidade, sem sobras da anterior. (Task 3)
3. Telefone digitado como `(41) 99999-9999`, `41999999999` ou `+55 41 3359-2432`: todos aceitos; `abc` e `1234`: recusados. (Task 3)
4. Painel de capítulo mais alto que a tela (celular deitado, fonte ampliada): o progresso da cena ainda chega a cada capítulo e o texto inteiro é alcançável. (Task 7, `mapProgress` com blocos desiguais)
5. WebGL falha ou perde o contexto depois de aberto: aparece a imagem de reserva, não um buraco branco. (Task 7)

---

### Task 1: Base do projeto e átomos

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vitest.config.ts`, `.gitignore`, `src/app/{layout,page}.tsx`, `src/app/globals.css`, `src/lib/cn.ts`, `src/lib/motion.ts`
- Create: `src/components/atoms/{Button,Chip,Eyebrow,Heading,Text,Container,Logo,LogoMark,Input,Textarea,Select,Checkbox,Counter,Wordmark,ContourLines,Reveal,Marquee,WhatsAppIcon}/`

**Interfaces — Produces:**
- `Button`: `{ variant: "quote" | "primary" | "outline" | "ghost" | "whatsapp"; size?: "sm" | "md" | "lg"; href?: string; external?: boolean } & ButtonHTMLAttributes`. Com `href`, renderiza `<a>`.
- `Reveal`: `{ children; delay?: number; className?; as? }`. `Counter`: `{ value: number; prefix?: string }`. `Marquee`: `{ children; duration?: number; reverse?: boolean; label: string }`.
- `easeOut = [0.2, 0.8, 0.2, 1]` em `lib/motion.ts`. `cn(...classes)`.

- [ ] **Step 1:** Gerar o projeto com `create-next-app@16.5.1` (TypeScript, Tailwind, ESLint, App Router, `src/`, alias `@/*`) numa pasta temporária e copiar para o repositório, preservando `docs/` e `.git`.
- [ ] **Step 2:** Instalar `three @react-three/fiber @react-three/drei motion lenis zod react-hook-form @hookform/resolvers zustand lucide-react clsx tailwind-merge` e, como dev, `vitest @types/three prettier`. Scripts: `dev`, `build`, `start`, `lint`, `typecheck` (`tsc --noEmit`), `test` (`vitest run`).
- [ ] **Step 3:** Tokens da seção 6 do documento em `@theme` (`--color-green-50` … `--color-surface`), fontes via `next/font/google` (Space Grotesk, JetBrains Mono, e a fonte de corpo), foco visível global e bloco `prefers-reduced-motion`.
- [ ] **Step 4:** Implementar os átomos com as interfaces acima.
- [ ] **Step 5:** `npm run typecheck && npm run lint && npm run build`. Esperado: sem erros.
- [ ] **Step 6:** Commit `feat: base Next.js, tokens e átomos`.

### Task 2: Conteúdo e imagens oficiais

**Files:**
- Create: `src/content/{types,site,stats,about,team,segments,services,simulator,cases,clients,posts}.ts`, `public/images/{brand,cases,blog,time}/*`
- Test: `src/content/content.test.ts`

**Interfaces — Produces (`types.ts`):**
- `type SegmentId = "infraestrutura" | "energia" | "industria" | "construcao"`
- `type NeedId = "licenciar" | "regularizar" | "condicionantes" | "gestao" | "residuos" | "campo" | "outra"`
- `ServiceItem { id: string; label: string; segments: SegmentId[] }`, `ServiceGroup { title: string; items: ServiceItem[] }`, `Service { id; name; summary; paragraphs: string[]; groups: ServiceGroup[] }`
- `Segment { id: SegmentId; name; paragraphs: string[]; highlights: string[] /* ids de ServiceItem */; sceneLabels: string[] }`
- `Need { id: NeedId; label; itemIds: string[]; reason: string }`
- `services`, `segments`, `needs`, `deadlines`, `cases`, `posts`, `team`, `clients`, `stats`, `about`, `site`; auxiliares `allItems: ServiceItem[]`, `itemById: Map<string, ServiceItem>`.

- [ ] **Step 1:** Teste de integridade, que falha:

```ts
it("ids de subitens são únicos", () => expect(new Set(allItems.map(i => i.id)).size).toBe(allItems.length));
it("todo id citado existe", () => {
  const cited = [...segments.flatMap(s => s.highlights), ...needs.flatMap(n => n.itemIds)];
  expect(cited.filter(id => !itemById.has(id))).toEqual([]);
});
it("contagens oficiais", () => {
  expect([services.length, segments.length, team.length, posts.length, cases.length, about.specialties.length, about.values.length])
    .toEqual([8, 4, 25, 12, 4, 16, 6]);
});
it("cada segmento destaca de 6 a 10 serviços que se aplicam a ele", () => {
  for (const s of segments) {
    expect(s.highlights.length).toBeGreaterThanOrEqual(6);
    expect(s.highlights.length).toBeLessThanOrEqual(10);
    for (const id of s.highlights) expect(itemById.get(id)!.segments).toContain(s.id);
  }
});
it("toda imagem local existe em public/", () => { /* existsSync para cases, posts e team */ });
```

- [ ] **Step 2:** `npm test`. Esperado: FAIL (módulos inexistentes).
- [ ] **Step 3:** Baixar as imagens do inventário, tentando primeiro a URL sem `-LxA`; converter para WebP com lado maior de até 1200px (time: 480px).
- [ ] **Step 4:** Escrever os arquivos de dados. Relação serviço × segmento e itens por necessidade seguem as bases das seções 9 e 10 do documento, com `// validar com a In Natura`.
- [ ] **Step 5:** `npm test`. Esperado: PASS.
- [ ] **Step 6:** Commit `feat: conteúdo oficial tipado e imagens`.

### Task 3: Lógica do simulador e dos formulários

**Files:**
- Create: `src/lib/recommend.ts`, `src/lib/schemas.ts`, `src/lib/whatsapp.ts`, `src/lib/leads/submitLead.ts`, `src/store/simulator.ts`, `src/store/services-filter.ts`
- Test: `src/lib/recommend.test.ts`, `src/lib/schemas.test.ts`, `src/lib/whatsapp.test.ts`, `src/store/simulator.test.ts`

**Interfaces — Produces:**
- `recommend(segment: SegmentId | "nao-sei", need: NeedId): string[]` (máx. 6)
- `leadContactSchema`, `contactFormSchema` (Zod), `isValidPhone(v: string): boolean`
- `whatsappLink(message?: string): string`
- `submitLead(lead: Lead): Promise<{ ok: true }>` (simulado, 1200 ms)
- `useSimulator`: `{ step: 1|2|3|4|5|6; segment; need; needText; place; deadline; itemIds; setSegment; setNeed; toggleItem; goTo; startWithSegment(id); reset }` (5 = resumo, 6 = sucesso)
- `useServicesFilter`: `{ segment: SegmentId | "todos"; setSegment }`

- [ ] **Step 1:** Testes que falham:

```ts
// recommend
expect(recommend("energia", "outra")).toEqual([]);
for (const s of segmentIds) for (const n of needIds) expect(recommend(s, n).length).toBeLessThanOrEqual(6);
// todo recomendado pertence à necessidade, na ordem dela; e ao segmento quando há interseção
expect(recommend("nao-sei", "gestao")).toEqual(need("gestao").itemIds.slice(0, 6));
// telefone
for (const ok of ["(41) 99999-9999", "41999999999", "+55 41 3359-2432"]) expect(isValidPhone(ok)).toBe(true);
for (const bad of ["abc", "1234", ""]) expect(isValidPhone(bad)).toBe(false);
// consentimento obrigatório, e-mail inválido e nome só com espaços são recusados
// whatsapp
expect(whatsappLink("Olá & até")).toBe(`https://wa.me/${site.whatsapp}?text=Ol%C3%A1%20%26%20at%C3%A9`);
// store: startWithSegment("energia") a partir do passo 6 → step 2, segment "energia", itemIds recalculados
// store: setNeed("gestao") após toggleItem → itemIds === recommend(segment, "gestao")
```

- [ ] **Step 2:** `npm test`. Esperado: FAIL.
- [ ] **Step 3:** Implementar. Os dados de contato ficam no React Hook Form do organismo, fora do store, para sobreviverem à troca de segmento.
- [ ] **Step 4:** `npm test`. Esperado: PASS.
- [ ] **Step 5:** Commit `feat: recomendação, validação e estado do simulador`.

### Task 4: Estrutura da página, abertura, segmentos, indicadores e sobre (sem 3D)

**Files:**
- Create: organismos `Header`, `MobileMenu`, `TerrainStory`, `StatsBand`, `AboutSection`, `TeamStrip`, `Footer`, `WhatsAppFloat`, `SmoothScroll`; moléculas `NavLinks`, `ChapterPanel`, `ChapterNav`, `StatCard`, `ValueCard`, `TeamCard`, `ExperienceSeal`, `SectionHeader`; `templates/LandingTemplate`; `hooks/useActiveSection.ts`

**Interfaces — Produces:**
- `TerrainStory` substitui os nomes `HeroTerrain` + `SegmentsStory` do documento: é um bloco só, com `#inicio` e `#segmentos` dentro. Cada bloco de texto tem `data-story-step="intro|infraestrutura|energia|industria|construcao|final"`, usado na Task 7.

- [ ] **Step 1:** Carregar a skill `frontend-design` e fixar a linguagem de layout antes de escrever as seções.
- [ ] **Step 2:** Implementar as seções 0 a 4 e 11 do documento, com a imagem de reserva no lugar da cena (um quadro provisório até a Task 8).
- [ ] **Step 3:** Conferir no navegador em 1440, 768 e 375px: sem rolagem horizontal, uma só `h1`, menu do celular abre, fecha com Esc e prende o foco.
- [ ] **Step 4:** `npm run typecheck && npm run lint`. Commit `feat: estrutura da página e seções institucionais`.

### Task 5: Serviços e simulador

**Files:**
- Create: organismos `ServicesExplorer`, `QuoteSimulator`; moléculas `SegmentFilter`, `ServiceListItem`, `ServiceDetail`, `OptionCard`, `StepIndicator`, `FormField`, `MiniDiorama`, `LeadSummary`, e um passo por pasta (`StepSegment`, `StepNeed`, `StepServices`, `StepContact`, `StepSummary`, `StepSuccess`)

**Interfaces — Consumes:** `useSimulator`, `useServicesFilter`, `recommend`, `leadContactSchema`, `submitLead`, `whatsappLink`.

- [ ] **Step 1:** Explorador: lista + detalhe no desktop, acordeão no celular; com filtro, subitens fora do segmento somem e serviços sem nenhum subitem no segmento também.
- [ ] **Step 2:** Simulador conforme a seção 9 do documento, incluindo a tela de sucesso com o texto exato "Recebemos sua solicitação. Nossa equipe comercial vai entrar em contato."
- [ ] **Step 3:** No navegador, percorrer o fluxo completo (Energia → Licenciar → editar serviços → contato → resumo → sucesso), o botão de capítulo com o simulador já aberto e os erros de campo vazio.
- [ ] **Step 4:** Commit `feat: explorador de serviços e simulador de orçamento`.

### Task 6: Cases, clientes, blog e contato

**Files:**
- Create: organismos `CasesCarousel`, `CaseDrawer`, `ClientsMarquee`, `BlogSection`, `ContactSection`; moléculas `CaseCard`, `PostCard`, `ContactItem`, `MapCard`

- [ ] **Step 1:** Implementar as seções 7 a 10 do documento. O painel do case usa `<dialog>` nativo (foco preso, Esc fecha, foco volta ao card).
- [ ] **Step 2:** No navegador: abrir e fechar um case pelo teclado, filtrar o blog por Legislação (1 post, sem lista vazia quebrada), enviar o contato vazio e válido.
- [ ] **Step 3:** Commit `feat: cases, clientes, blog e contato`.

### Task 7: Cena 3D "Terreno vivo"

**Files:**
- Create: `src/lib/story.ts`, `src/lib/device.ts`, `src/components/scene/**` (átomos, moléculas e organismos da seção 11 do documento, mais o átomo `Stage`), `src/components/organisms/TerrainStage/`
- Modify: `TerrainStory`
- Test: `src/lib/story.test.ts`, `src/lib/device.test.ts`

**Interfaces — Produces:**
- `mapProgress(scroll: number, knots: { scroll: number; t: number }[]): number`: interpolação linear por trechos, limitada às pontas. Os nós vêm do centro de cada `data-story-step`; `t` alvo: intro 0, infraestrutura .25, energia .45, industria .65, construcao .835, final 1.
- `storyProgress: { target: number; current: number }`, objeto mutável lido em `useFrame`.
- `chapterAt(t: number): SegmentId | "intro" | "final"`, com os limites .15/.35/.55/.75/.92.
- `canRender3D(env: { webgl: boolean; reducedMotion: boolean; touch: boolean; deviceMemory?: number; cores?: number }): boolean`
- `<Stage at={number} span={number} mode="drop" | "grow">`: faz qualquer peça surgir na janela `[at, at+span]` da linha do tempo, reversível.

- [ ] **Step 1:** Testes que falham:

```ts
const knots = [{ scroll: 0, t: 0 }, { scroll: 1000, t: .25 }, { scroll: 4000, t: .45 }]; // blocos desiguais
expect(mapProgress(500, knots)).toBeCloseTo(.125);
expect(mapProgress(2500, knots)).toBeCloseTo(.35);
expect(mapProgress(-50, knots)).toBe(0);
expect(mapProgress(9999, knots)).toBe(.45);
expect(mapProgress(10, [{ scroll: 0, t: 0 }, { scroll: 0, t: .25 }])).toBe(.25); // nós colados não dão NaN
expect([0, .2, .4, .6, .8, .95].map(chapterAt)).toEqual(["intro", "infraestrutura", "energia", "industria", "construcao", "final"]);
const iphone = { webgl: true, reducedMotion: false, touch: true, cores: 4 };
expect(canRender3D(iphone)).toBe(true);
expect(canRender3D({ ...iphone, deviceMemory: 4 })).toBe(false);
expect(canRender3D({ ...iphone, reducedMotion: true })).toBe(false);
expect(canRender3D({ ...iphone, webgl: false })).toBe(false);
```

- [ ] **Step 2:** `npm test`: FAIL. Implementar `story.ts` e `device.ts`. `npm test`: PASS.
- [ ] **Step 3:** Terreno de 14×14 com dois blocos de grama separados pelo leito do rio (corte real, não faixa pintada), solo e rocha. Um segmento por quadrante: infraestrutura (+x,+z), energia (+x,−z), indústria (−x,−z), construção (−x,+z). A câmera dá uma volta: azimutes 45°, 135°, 225°, 315° e 405° no fim.
- [ ] **Step 4:** Peças de cada quadrante conforme a linha do tempo 8.2, todas dentro de `Stage`. Etiquetas com `<Html>` e `aria-hidden` (o conteúdo já está no painel).
- [ ] **Step 5:** `TerrainStage`: decide 3D ou imagem, carrega com `next/dynamic` (`ssr: false`) após ociosidade, pausa fora da tela, e troca para a imagem por `ErrorBoundary` e por `webglcontextlost`.
- [ ] **Step 6:** Capturas em 1440 e 375px nos seis momentos. Forçar `webglcontextlost` e confirmar a troca para a imagem.
- [ ] **Step 7:** Commit `feat: cena 3D Terreno vivo`.

### Task 8: Imagem de reserva, SEO, README e verificação final

**Files:**
- Create: `public/images/terreno-poster.webp`, `src/app/{sitemap,robots}.ts`, `src/app/opengraph-image.*`, `src/app/icon.png`, `src/lib/seo.ts`
- Modify: `src/app/layout.tsx`, `README.md`
- Test: `src/lib/seo.test.ts`

**Interfaces — Produces:** `isIndexable(value?: string): boolean` (só `"true"` indexa), `organizationJsonLd()`.

- [ ] **Step 1:** Teste: `isIndexable(undefined)` e `isIndexable("false")` → `false`; `isIndexable("true")` → `true`. Implementar.
- [ ] **Step 2:** Capturar a imagem de reserva e a de Open Graph da própria cena no fim da linha do tempo.
- [ ] **Step 3:** Metadados, JSON-LD, sitemap, robots, README (rodar, publicar na Vercel, variável de indexação, pendências da seção 15).
- [ ] **Step 4:** `npm test && npm run typecheck && npm run lint && npm run build`. Esperado: tudo sem erros.
- [ ] **Step 5:** Com `npm start`: capturas em 1440, 768 e 375px, teste com movimento reduzido, `/robots.txt` com `Disallow: /`, Lighthouse mobile (acessibilidade ≥ 95, desempenho ≥ 80; SEO 100 medido com a variável em `true`).
- [ ] **Step 6:** Commit `feat: SEO, imagem de reserva e README`.
