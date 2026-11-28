# A planta técnica — acrescento ao documento do site

Data: 28/11/2026 · Aprovado pelo Diogo («sim, avança no main») · Base: `2026-11-28-site-dmcad-design.md`

## Porquê
O Diogo quer animações «incríveis», mais do que o 21st.dev, «totalmente inovador». A direção (proposta do Claude,
aprovada): o nome acaba em CAD; o site desenha-se como uma planta técnica. Dois momentos, nada mais.

## 1. A linha que desenha o site
- Uma linha fina e contínua desce pela margem esquerda da página inicial e, em cada secção, desenha a figura dela como um
  plotter: a rede (Frases), o ecrã de um programa (Departamentos), a peça em camadas (3D) e, no fecho, `{dm}_` traçado.
- Cotas de desenho técnico só com factos reais («30 min», «Santarém · Lisboa» não: sem «·» — «Santarém e Lisboa»).
- Desenho ligado ao scroll com CSS (`animation-timeline: view()` / `scroll()`), sem JavaScript; onde o browser não
  suporta, ou com movimento reduzido, aparece o desenho completo e parado.
- Plano, sem brilhos, sombras nem degradês; cor `--tinta`, a caneta (ponto) em `--chaveta`.

## 2. O terminal que reorganiza o site
- Na abertura, um terminal com 4 escolhas (botões): «o meu problema é a papelada», «a rede está sempre a cair», «quero
  aprender a usar IA», «tenho um salão ou clínica». Ao escolher, o terminal escreve a resposta e a página põe à frente o
  departamento certo (realçado) e muda o ramo das abas.
- Nada guardado (nem browser, nem servidor); `aria-live` no terminal; sem escolha, a página fica como hoje.

## Restrições
As do documento base. Desempenho: nenhuma biblioteca nova; o teste de ecrã continua a passar a 360 px.

## Plano (execução nesta sessão)
1. `src/lib/escolha.ts` (`ESCOLHAS`, `ramoDaEscolha`) + `EscolhaProvider`/`useEscolha` + `TerminalEscolha` na abertura;
   `Departamentos` e `AbasRamos` reagem. Testes: mapa das escolhas, terminal com 4 botões e `aria-live`, a escolha põe o
   departamento em primeiro.
2. `src/components/planta/` (`Fio`, `DesenhoRede`, `DesenhoPrograma`, `DesenhoPeca`, `AssinaturaTracada`) + `planta.css`.
   Testes: CSS só anima dentro de `@supports (animation-timeline: view())` e `prefers-reduced-motion: no-preference`;
   cada desenho com `role="img"`; nenhuma cota com números que não estejam no conteúdo.
3. Verificar: `npm run verificar`, `npm run ecra`, capturas a 360 e 1180 com o desenho a meio e completo; um teste de ecrã
   que confirma que o desenho avança com o scroll no Chromium.
