# Site da DMCAD — plano de construção

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir o site estático da DMCAD (página inicial + 4 páginas de departamento + privacidade), pronto a publicar na Vercel, com uma só ação: marcar conversa no Cal.com.

**Architecture:** Next.js (App Router) com `output: "export"`; conteúdo em módulos TypeScript (`src/conteudo/`) lido por componentes de servidor; só quatro componentes de cliente (tema, passos da IA, rede, abas). Estilos com Tailwind 4 sobre os tokens do sistema de design (`design-system/tokens.css`), movimento em CSS puro.

**Tech Stack:** Next.js 16.4.6, React 19.3.1, TypeScript 5.9.3, Tailwind 4.3.3 (`@tailwindcss/postcss` 4.3.3), ESLint 9.39.5 + `eslint-config-next` 16.4.6, Vitest 5.0.5, `@vercel/analytics`, Playwright (já instalado no ambiente; `require('playwright')`). Mesmas versões do Belessa (`/home/user/Belessa-v2/package.json`).

**Spec:** `docs/superpowers/specs/2026-11-28-site-dmcad-design.md` (aprovado a 28/11/2026). Mockup de referência: `design-system/mockup-v6.dc.html` (lido como especificação de textos e aspeto, não como código).

## Global Constraints

- Português de Portugal, tratamento por «tu», masculino universal; `<html lang="pt-PT">`.
- Sistema de design: `design-system/README.md` e `design-system/tokens.css` são a fonte única (nomes `--verde-barrete`, `--azul-calcao`, `--encarnado`, `--ambar`, `--fundo`, `--tinta`, …). Courier Prime (títulos, terminal, botões) e Atkinson Hyperlegible (texto); Courier nunca em parágrafos de mais de 3 linhas.
- Sem sombras, sem degradês; uma cor de destaque por bloco; chavetas `{…}` só no título da abertura e no fecho.
- Proibido: rótulos por cima de cada título, cartões arredondados iguais, `→` nos botões, «A · B · C», fita a correr, animações de entrada por secção, «passa o rato».
- Nenhum número, resultado, testemunho ou caso inventado; nada de números, anos ou selos da HN.
- Uma só animação automática (a secretária); tudo o resto anima por ação da pessoa.
- Nada de terceiros no carregamento: fontes por `next/font` (servidas pelo site), sem pixels nem cookies; Vercel Web Analytics é a única medição.
- Contraste ≥ 4,5:1 (≥ 3:1 em texto ≥ 24 px e em linhas que levam informação) nos temas «campino» e «âmbar» e nos blocos de cor; alvos de toque ≥ 44 px; foco visível.
- Rodapé de todas as páginas: Luckytarget, Lda. · Zona Industrial Parque do Alto, Av. Prof. Egas Moniz, Armazém n.º 1, Porto Alto, 2135-232 Samora Correia, Portugal · NIF 508 725 607 (de `Belessa-v2/src/lib/textos-site.ts`, `IDENTIFICACAO`).
- Valores ainda em aberto (§11 do spec) entram como `pendente("…")`, que escreve `[a confirmar: …]`; nenhum chega a produção (Task 9).
- Commits no branch `hnferramentas/intelligent-lamport-8f73z7`, mensagens em português, com as linhas de atribuição da sessão.

## Review Focus

1. Telemóvel a 360 px: o título não corta, não há deslizar para o lado, e «Marcar conversa» está no primeiro ecrã (≤ 740 px de altura). → teste Playwright na Task 10.
2. Movimento reduzido ligado: a secretária mostra a lista arrumada, todas as notas visíveis e sem se sobreporem. → teste Playwright na Task 10.
3. Sem JavaScript: os botões de marcar são `<a href>` para o Cal.com, as perguntas estão visíveis e as abas mostram o primeiro ramo. → testes de HTML do servidor nas Tasks 3, 5 e 6.
4. Tema escuro guardado: abre escuro sem piscar, e os cartões e blocos mantêm contraste. → teste de `temaInicial` na Task 3 e de contraste na Task 1.
5. Textos `[a confirmar` em produção. → `scripts/sem-pendentes.mjs` na Task 9.

---

### Task 1: Esqueleto do projeto, tokens e blocos de cor

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vitest.config.ts`, `.gitignore`, `src/app/globals.css`, `src/app/layout.tsx` (mínimo), `src/app/page.tsx` (mínimo), `src/lib/contraste.ts`
- Test: `testes/contraste.test.ts`

**Interfaces:**
- Produces: `razaoDeContraste(a: string, b: string): number` (hex `#RRGGBB`, fórmula WCAG 2.x); classes CSS `.cartao` e atributo `[data-cor="encarnado"|"azul"|"verde"|"ambar"]`; scripts `npm run verificar` (= `tsc --noEmit && eslint . && vitest run && next build`), `npm test`.

- [ ] **Step 1:** Criar o projeto com as versões do Tech Stack; `next.config.ts` com `output: "export"`, `images: { unoptimized: true }`. `globals.css` importa `tailwindcss` e `../../design-system/tokens.css`, mapeia os tokens em `@theme inline` (como `Belessa-v2/src/app/globals.css:134`) e define os blocos de cor e `.cartao` com estes valores (do mockup v6):

```css
[data-cor="encarnado"]{--bloco:#C8102E;--tinta:#FFFFFF;--tinta-texto:#FFFFFF;--tinta-suave:#FFE3E7;--chaveta:#FFD580;--cursor:#FFD580;--linha:#E0596C;--acao:#F7F3EA;--sobre-acao:#C8102E}
[data-cor="azul"]{--bloco:#1B2A4A;--tinta:#F7F3EA;--tinta-texto:#F7F3EA;--tinta-suave:#B9C2D6;--chaveta:#FFB000;--cursor:#FFD580;--linha:#3A4A6E}
[data-cor="verde"]{--bloco:#1E5631;--tinta:#F7F3EA;--tinta-texto:#F7F3EA;--tinta-suave:#CFE3D5;--chaveta:#FFD580;--cursor:#FFD580;--linha:#3C7350}
[data-cor="ambar"]{--bloco:#FFB000;--tinta:#1A1208;--tinta-texto:#1A1208;--tinta-suave:#4A3200;--chaveta:#1E5631;--cursor:#1E5631;--linha:#C98A00}
```
`.cartao` repõe os valores do tema campino (fundo `#FFFDF8`) no tema campino e os do âmbar (`--fundo-elevado` `#241A0C`, tinta `#FFB000`) quando `[data-theme="ambar"]` está na raiz — o mockup forçava sempre claro; aqui segue o tema.

- [ ] **Step 2: Teste de contraste (falha primeiro)** — `testes/contraste.test.ts`: `razaoDeContraste("#FFFFFF","#000000")` ≈ 21; e, para cada par texto/fundo da lista abaixo, `>= 4.5` (ou `>= 3` onde marcado):
  campino `#1B2A4A`/`#F7F3EA`, `#4A5670`/`#F7F3EA`, `#FFFFFF`/`#C8102E`; âmbar `#FFB000`/`#1A1208`, `#FFD580`/`#1A1208`, `#C98A00`/`#1A1208`, `#1A1208`/`#FFB000`; blocos: cada `--tinta-texto` e `--tinta-suave` sobre o `--bloco` dele; `#FFD580`/`#C8102E` (≥ 3, só título grande); fio da rede `#4A5670`/`#FFFDF8` (≥ 3); cartão âmbar `#FFD580`/`#241A0C`.
- [ ] **Step 3:** `npx vitest run testes/contraste.test.ts` → FAIL (`razaoDeContraste` não existe).
- [ ] **Step 4:** Implementar `razaoDeContraste` em `src/lib/contraste.ts`.
- [ ] **Step 5:** `npm run verificar` → PASS, e `out/index.html` existe.
- [ ] **Step 6:** Commit «Esqueleto do site da DMCAD com os tokens da marca».

### Task 2: Conteúdo

**Files:**
- Create: `src/conteudo/site.ts`, `src/conteudo/departamentos.ts`, `src/conteudo/ramos.ts`, `src/conteudo/frases.ts`, `src/conteudo/perguntas.ts`, `src/lib/pendentes.ts`
- Test: `testes/conteudo.test.ts`

**Interfaces:**
- Produces:
  - `pendente(oque: string): string` → `` `[a confirmar: ${oque}]` ``
  - `site.ts`: `CAL_URL` (= `pendente("link do Cal.com")` até haver), `SITE_URL = "https://dmcad.pt"`, `EMAIL`, `TELEFONE` (pendentes), `LUCKYTARGET = { nome, morada, nif }`, `HN = { loja: "https://www.hnhitnails.com", academy: "https://academy.hnhitnails.com" }`, `BELESSA = { site: "https://www.belessa.pt", aderir: "https://www.belessa.pt/aderir" }`, `CODIGO_REVENDEDOR` (pendente), `TITULO_ABERTURA = ["Menos papelada.", "Mais {negócio}."]` (pendente de decisão, §11.2)
  - `type Departamento = { slug: "programas-e-ia" | "redes-e-suporte" | "formacao" | "belessa"; titulo: string; descricao: string; cor: "encarnado" | "azul" | "verde" | "ambar"; palavrasSimples: string[]; itens: { texto: string; onde?: "no local" | "à distância" | "os dois" }[]; perguntas: Pergunta[] }`; `DEPARTAMENTOS: Departamento[]` (4, nesta ordem)
  - `type Ramo = { id: string; nome: string; antes: string[]; depois: string[]; destino: string }`; `RAMOS` (café ou restaurante, oficina, loja, salão ou clínica → `destino: "/belessa"`, escritório)
  - `FRASES: { diz: string; faz: string; destino: string }[]` (6, da tabela do mockup)
  - `type Pergunta = { p: string; r: string }`; `PERGUNTAS` (as do mockup + «Em quanto tempo me respondes?» com `pendente`)

- [ ] **Step 1: Testes (falham primeiro)** em `testes/conteudo.test.ts`:
  - `DEPARTAMENTOS.map(d => d.slug)` igual a `["programas-e-ia","redes-e-suporte","formacao","belessa"]`.
  - Nenhum texto (todos os campos de todos os módulos, percorridos) contém `«`, `»`, `num minuto`, `→`, ` · `.
  - Nenhum texto contém `{` fora de `TITULO_ABERTURA` (chavetas só na abertura e no fecho).
  - O ramo `salão ou clínica` tem `destino: "/belessa"`; os outros apontam para um `slug` existente.
  - Em `redes-e-suporte` todos os itens têm `onde`.
  - `pendente("x")` === `"[a confirmar: x]"`.
- [ ] **Step 2:** `npx vitest run testes/conteudo.test.ts` → FAIL.
- [ ] **Step 3:** Escrever os módulos com os textos do mockup v6 e as correções do spec §9 («ponho a IA a preparar o trabalho repetido, e tu decides»; frases sem aspas; sem «num minuto»; «Para a tua empresa faço o mesmo» → `pendente("papel do Diogo no Belessa")`). Presencial: «distritos de Santarém e Lisboa».
- [ ] **Step 4:** Testes → PASS.
- [ ] **Step 5:** Commit «Conteúdo do site em módulos».

### Task 3: Estrutura comum — tema, cabeçalho, rodapé, botão de marcar

**Files:**
- Create: `src/lib/tema.ts`, `src/lib/cal.ts`, `src/components/marca/Logotipo.tsx`, `src/components/marca/BotaoMarcar.tsx`, `src/components/estrutura/Cabecalho.tsx`, `src/components/estrutura/Rodape.tsx`, `src/components/estrutura/TrocaTema.tsx` e `src/components/estrutura/PassarUtm.tsx` (os dois `"use client"`)
- Modify: `src/app/layout.tsx`
- Test: `testes/estrutura.test.tsx` (HTML por `renderToStaticMarkup` de `react-dom/server`)

**Interfaces:**
- Consumes: `CAL_URL`, `LUCKYTARGET`, `HN`, `DEPARTAMENTOS` (Task 2).
- Produces: `temaInicial(guardado: string | null, prefereEscuro: boolean): "campino" | "ambar"`; `SCRIPT_TEMA: string` (corre no `<head>` antes de pintar, põe `data-theme` na `<html>`); `urlMarcacao(base: string, pesquisa: string): string` (acrescenta os `utm_*` de `pesquisa` a `base`, ignora o resto); `<BotaoMarcar texto?: string />` (`<a href={CAL_URL}>`, por omissão «Marcar conversa»); `<Cabecalho />`, `<Rodape />`.

- [ ] **Step 1: Testes (falham primeiro):**
  - `temaInicial("ambar", false)` → `"ambar"`; `temaInicial(null, true)` → `"ambar"`; `temaInicial(null, false)` → `"campino"`; `temaInicial("lixo", false)` → `"campino"`.
  - `urlMarcacao("https://cal.com/x", "?utm_source=meta&foo=1")` → `"https://cal.com/x?utm_source=meta"`.
  - HTML do `<Cabecalho />` contém «do grupo HN Hit Nails», um `<a` com `href` igual a `CAL_URL`, e as ligações para os 4 `slug`.
  - HTML do `<Rodape />` contém «Luckytarget, Lda.», «508 725 607», `href="/privacidade"`, `https://www.livroreclamacoes.pt`, `https://www.hnhitnails.com`, `https://academy.hnhitnails.com`.
- [ ] **Step 2:** `npx vitest run testes/estrutura.test.tsx` → FAIL.
- [ ] **Step 3:** Implementar. `layout.tsx`: `lang="pt-PT"`, fontes por `next/font/google` (`Courier_Prime` 400/700, `Atkinson_Hyperlegible` 400/700, `display: "swap"`, variáveis CSS), `<script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />` no `<head>`, `suppressHydrationWarning` na `<html>`, `<Analytics />` de `@vercel/analytics/next`. `PassarUtm` (`"use client"`, montado no `layout`): ao abrir, se o endereço tiver `utm_*`, troca o `href` de cada `a[data-marcar]` por `urlMarcacao(CAL_URL, location.search)`; `<BotaoMarcar />` leva `data-marcar`. `TrocaTema`: botão com texto fixo «Ecrã escuro» e `aria-pressed`, guarda em `localStorage` (com `try/catch`). O botão de marcar fica visível no cabeçalho também a 360 px; o menu encolhe para os 4 departamentos.
- [ ] **Step 4:** Testes → PASS; `npm run verificar` → PASS.
- [ ] **Step 5:** Commit «Cabeçalho, rodapé, tema e botão de marcar».

### Task 4: Abertura e secretária

**Files:**
- Create: `src/components/seccoes/Abertura.tsx`, `src/components/seccoes/Secretaria.tsx`, `src/components/seccoes/secretaria.css`
- Test: `testes/secretaria.test.tsx`

**Interfaces:**
- Consumes: `TITULO_ABERTURA`, `<BotaoMarcar />`.
- Produces: `<Abertura />`, `<Secretaria />`; `NOTAS: { texto: string; cor: "encarnado"|"ambar"|"azul"|"verde" }[]` (as 6 do mockup, por ordem arrumada).

- [ ] **Step 1: Testes (falham primeiro):**
  - HTML de `<Secretaria />` tem as 6 notas por ordem de `NOTAS`, cada uma com «ok», e a frase «papelada arrumada»; o contentor tem `role="img"` e `aria-label`.
  - `secretaria.css` (lido como texto): todo o `@keyframes` está dentro de `@media (prefers-reduced-motion: no-preference)`; contém `animation-iteration-count: 2`; nenhum `@keyframes` contém `left:` nem `top:`.
  - HTML de `<Abertura />` tem um `<h1>` com «Menos papelada.» e o `<BotaoMarcar />` antes do segundo parágrafo.
- [ ] **Step 2:** `npx vitest run testes/secretaria.test.tsx` → FAIL.
- [ ] **Step 3:** Implementar. Estado-base: lista arrumada, visível, sem animação. Com movimento: as notas partem espalhadas e coloridas (`transform` + `opacity` + cor) para a posição da lista, 2 vezes, e param arrumadas. Título: `clamp(30px, 9vw, 104px)`, quebra livre abaixo de 480 px; efeito de escrever só em `@media (min-width: 480px) and (prefers-reduced-motion: no-preference)`. A largura das notas acompanha o texto mais longo («encomenda de 12 caixas») sem sair da caixa a 360 px.
- [ ] **Step 4:** Testes → PASS.
- [ ] **Step 5:** Commit «Abertura e secretária».

### Task 5: Figuras interativas

**Files:**
- Create: `src/components/interativos/PassosIA.tsx`, `Rede.tsx`, `AbasRamos.tsx` (os três `"use client"`), `src/components/interativos/PecaCss.tsx`, `src/lib/passos.ts`
- Test: `testes/interativos.test.tsx` (ambiente `jsdom` só neste ficheiro: `// @vitest-environment jsdom`; dev-deps `jsdom` e `@testing-library/react`, versões exatas fixadas no `package.json`)

**Interfaces:**
- Consumes: `RAMOS` (Task 2).
- Produces: `proximoPasso(n: 1|2|3|4): 1|2|3|4` (4 → 1); `ROTULOS_PASSO = { 1: "Ver o que a IA faz", 2: "Ver a resposta preparada", 3: "Aprovar e enviar", 4: "Ver outra vez" }`; `<PassosIA />`, `<Rede />`, `<AbasRamos ramos={Ramo[]} />`, `<PecaCss />`.

- [ ] **Step 1: Testes (falham primeiro):**
  - `proximoPasso(1)` → 2 … `proximoPasso(4)` → 1.
  - `<PassosIA />`: começa só com o email; carregar no botão 3 vezes mostra «Aprovaste, e a resposta seguiu.»; a zona dos passos tem `aria-live="polite"`.
  - `<Rede />`: tem um `<button>` «Ver os dados a circular»; o `<svg>` não tem `tabindex`; os fios usam a cor `var(--tinta-suave)` (ou `#4A5670`), não `#DCD5C6`.
  - `<AbasRamos />`: `role="tablist"`, 5 `role="tab"`, o primeiro com `aria-selected="true"` e um `role="tabpanel"` com o texto do café; seta para a direita no primeiro separador passa `aria-selected` ao segundo; o painel do salão tem uma ligação para `/belessa`.
  - `<PecaCss />`: tem `<button>` «Imprimir a peça»; sem `tabindex` no desenho.
  - Nenhum dos quatro contém o texto «passa o rato».
- [ ] **Step 2:** `npx vitest run testes/interativos.test.tsx` → FAIL.
- [ ] **Step 3:** Implementar (as cores do SVG por variáveis do tema, para seguir o âmbar).
- [ ] **Step 4:** Testes → PASS.
- [ ] **Step 5:** Commit «Figuras interativas: passos da IA, rede, abas e peça».

### Task 6: Página inicial

**Files:**
- Create: `src/components/seccoes/LigacaoHN.tsx`, `Frases.tsx`, `Departamentos.tsx`, `ComoPodiaSer.tsx`, `Belessa.tsx`, `ComoTrabalho.tsx`, `QuemSou.tsx`, `Perguntas.tsx`, `Fecho.tsx`
- Modify: `src/app/page.tsx`
- Test: `testes/inicial.test.tsx`

**Interfaces:**
- Consumes: Tasks 2–5.
- Produces: secções reutilizáveis; `<Perguntas lista={Pergunta[]} />` e `<Fecho />` são usados também na Task 7.

- [ ] **Step 1: Testes (falham primeiro)** sobre o HTML de `src/app/page.tsx`:
  - Ordem das secções do spec §6.1 (pelos `<h2>`): Frases, departamentos, «Como podia ser no teu negócio», Belessa, «Como trabalho», «Quem sou», «Perguntas que me fazem», fecho.
  - Pelo menos 3 `<a` com `href` igual a `CAL_URL`.
  - Cada uma das 6 linhas de `FRASES` é uma ligação para o `destino`.
  - Todas as respostas das perguntas estão no HTML (sem `<details>` fechados).
  - Só dois `<h1>/<h2>` contêm `{`: o `<h1>` e o título do fecho.
  - O fecho tem `data-cor="encarnado"`; a Belessa `data-cor="azul"`.
  - «Como trabalho» é uma `<ol>` com 4 `<li>`.
  - A ligação à HN aparece uma vez fora do rodapé: uma linha com «grupo HN Hit Nails» e as duas ligações `HN.loja` e `HN.academy`, sem algarismos nessa linha.
- [ ] **Step 2:** `npx vitest run testes/inicial.test.tsx` → FAIL.
- [ ] **Step 3:** Implementar seguindo o mockup v6 e os Global Constraints. «Quem sou»: foto `pendente("foto do Diogo")` como texto alternativo até haver ficheiro. Belessa: captura `pendente("captura real do Belessa, conta qa@hncare.pt")` ao lado da ilustração.
- [ ] **Step 4:** Testes → PASS; `npm run verificar` → PASS.
- [ ] **Step 5:** Commit «Página inicial».

### Task 7: Páginas de departamento

**Files:**
- Create: `src/app/[departamento]/page.tsx`, `src/components/seccoes/PaginaDepartamento.tsx`
- Test: `testes/departamentos.test.tsx`

**Interfaces:**
- Consumes: `DEPARTAMENTOS`, `BELESSA`, `CODIGO_REVENDEDOR`, figuras da Task 5, `<Perguntas />`, `<Fecho />`.
- Produces: `generateStaticParams(): { departamento: string }[]`; `dynamicParams = false`; `generateMetadata` com `title` = `titulo` e `description` = `descricao` do departamento.

- [ ] **Step 1: Testes (falham primeiro):**
  - `generateStaticParams()` devolve os 4 `slug`.
  - Para cada departamento: `<h1>` = `titulo`; ≥ 2 `<a href={CAL_URL}>`; a secção «em palavras simples»; o bloco com `data-cor` = `cor`.
  - `programas-e-ia` tem `<PassosIA />`; `redes-e-suporte` tem `<Rede />` e as etiquetas «no local / à distância»; `belessa` tem uma ligação com `href` = `` `${BELESSA.aderir}?convite=${CODIGO_REVENDEDOR}` `` e texto «Aderir sozinho no Belessa», além do botão de marcar para a ajuda a começar.
  - Só a página `belessa` tem ligações externas fora do rodapé.
- [ ] **Step 2:** `npx vitest run testes/departamentos.test.tsx` → FAIL.
- [ ] **Step 3:** Implementar.
- [ ] **Step 4:** Testes → PASS; `npm run verificar` → PASS (gera `out/programas-e-ia.html` … `out/belessa.html`).
- [ ] **Step 5:** Commit «Páginas de departamento».

### Task 8: Privacidade e SEO

**Files:**
- Create: `src/app/privacidade/page.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/lib/json-ld.ts`, `public/partilha.png` (1200×630, gerado a partir do ecrã da abertura com Playwright e guardado no repositório)
- Modify: `src/app/layout.tsx` (metadados base: `metadataBase: new URL(SITE_URL)`, Open Graph com `/partilha.png`), `src/app/page.tsx` (JSON-LD)
- Test: `testes/seo.test.ts`

**Interfaces:**
- Produces: `jsonLd(): object` (`@graph` com `Person` «Diogo Monteiro» e `ProfessionalService` «DMCAD», `areaServed`: `["Distrito de Santarém", "Distrito de Lisboa"]`, `provider`: `Organization` Luckytarget, Lda., `vatID` «PT508725607»).

- [ ] **Step 1: Testes (falham primeiro):**
  - `sitemap()` tem 6 URLs: `/`, os 4 departamentos, `/privacidade`, todas a começar por `SITE_URL`.
  - `robots()` permite tudo e aponta para o sitemap.
  - `jsonLd()` tem os dois `areaServed` e o `provider` com o NIF.
  - O HTML de `/privacidade` contém «Luckytarget, Lda.», «Cal.com» e «direitos».
- [ ] **Step 2:** `npx vitest run testes/seo.test.ts` → FAIL.
- [ ] **Step 3:** Implementar. A política parte de `Belessa-v2/src/lib/textos-legais.ts` (texto da Luckytarget) adaptada a: marcação pelo Cal.com (que dados, para quê, quanto tempo), contactos de quem pede ajuda, Vercel Web Analytics sem cookies; nada sobre clínicas. Primeira linha visível: `pendente("revisão por advogado")`.
- [ ] **Step 4:** Testes → PASS.
- [ ] **Step 5:** Commit «Privacidade e SEO».

### Task 9: Guardas de publicação

**Files:**
- Create: `scripts/sem-pendentes.mjs`, `scripts/sem-terceiros.mjs`, `vercel.json`
- Modify: `package.json` (`"postbuild": "node scripts/sem-pendentes.mjs && node scripts/sem-terceiros.mjs"`)
- Test: `testes/guardas.test.ts`

**Interfaces:**
- Produces: `encontrarPendentes(html: string): string[]` (todas as ocorrências de `[a confirmar` e `[a tua foto]`); `recursosDeFora(html: string, dominio: string): string[]` (URLs absolutas noutro domínio em `<script src>`, `<link rel="stylesheet|preload|icon">`, `<img src>`, `<iframe>`; ignora `<a href>`). O script de pendentes **falha** quando `VERCEL_ENV === "production"` ou com `--estrito`; nos outros casos só lista.

- [ ] **Step 1: Testes (falham primeiro):** `encontrarPendentes("<p>[a confirmar: x]</p>")` → 1; `recursosDeFora('<link rel="stylesheet" href="https://fonts.googleapis.com/x">', "dmcad.pt")` → 1; `recursosDeFora('<a href="https://www.belessa.pt">', "dmcad.pt")` → 0.
- [ ] **Step 2:** `npx vitest run testes/guardas.test.ts` → FAIL.
- [ ] **Step 3:** Implementar; `vercel.json` com `"outputDirectory": "out"` e cabeçalhos de segurança para `/(.*)`: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`.
- [ ] **Step 4:** Testes → PASS; `npm run build` → lista os pendentes atuais sem falhar; `VERCEL_ENV=production npm run build` → FALHA a listar os pendentes.
- [ ] **Step 5:** Commit «Guardas de publicação».

### Task 10: Ver o ecrã

**Files:**
- Create: `scripts/ver-ecra.mjs`, `testes/ecra.spec.mjs`

**Interfaces:**
- Produces: `node scripts/ver-ecra.mjs <rota> <largura> [escuro] [reduzido]` → captura em `capturas/` (pasta no `.gitignore`), com `deviceScaleFactor: 1`; `node testes/ecra.spec.mjs` corre os testes abaixo contra `npx serve out -l 3200`.

- [ ] **Step 1: Testes (falham se algo estiver mal):** a 360×740: `document.documentElement.scrollWidth <= 360` em todas as 6 rotas; o primeiro `a[href]` de marcar tem `bottom <= 740` na `/`; com `reducedMotion: "reduce"`, as 6 notas da secretária estão visíveis (`opacity` 1) e as suas caixas não se cruzam; com `colorScheme: "dark"` e sem nada guardado, a `<html>` tem `data-theme="ambar"` no primeiro pedido.
- [ ] **Step 2:** `npm run build && npx serve out -l 3200 &` e depois `node testes/ecra.spec.mjs` → PASS (corrigir na task dona o que falhar).
- [ ] **Step 3:** Capturas de `/` e `/belessa` a 360 e 1180, claro e escuro; olhar para elas e anotar no PR o que se viu.
- [ ] **Step 4:** Commit «Verificação do ecrã».

### Task 11: Publicar (só com o OK do Diogo)

- [ ] **Step 1:** Mostrar ao Diogo as capturas da Task 10 e a lista de pendentes que o build imprime; pedir OK explícito para criar o projeto na conta Vercel Hobby dele (decisão de 28/11/2026).
- [ ] **Step 2:** Com o OK: projeto Vercel ligado ao repositório `DiogoMonteiroHN/dmcad`, *framework* Next.js, sem variáveis de ambiente. O deploy de produção falha enquanto houver pendentes (Task 9): é o comportamento esperado.
- [ ] **Step 3:** Abrir o endereço de pré-visualização, conferir as 6 rotas e o `/sitemap.xml`; registar o resultado no PR.
