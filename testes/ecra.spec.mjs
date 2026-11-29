// Testes de ecrã contra o site servido em http://localhost:3200 (npx serve out -l 3200).
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const BASE = process.env.BASE ?? "http://localhost:3200";
const ROTAS = ["/", "/programas-e-ia", "/redes-e-suporte", "/formacao", "/belessa", "/privacidade"];
const falhas = [];
const verificar = (ok, msg) => { console.log(`${ok ? "ok " : "FALHA"} ${msg}`); if (!ok) falhas.push(msg); };

const browser = await chromium.launch();

{
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  for (const r of ROTAS) {
    await p.goto(BASE + r);
    const largura = await p.evaluate(() => document.documentElement.scrollWidth);
    verificar(largura <= 360, `360px ${r}: sem deslizar para o lado (scrollWidth ${largura})`);
  }
  await p.goto(BASE + "/");
  const fundo = await p.evaluate(() => {
    const a = [...document.querySelectorAll("main a[data-marcar], header a[data-marcar]")][0];
    return a ? a.getBoundingClientRect().bottom : Infinity;
  });
  verificar(fundo <= 740, `360px /: botão de marcar no primeiro ecrã (fundo ${Math.round(fundo)}px)`);
  await ctx.close();
}

{
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, reducedMotion: "reduce" });
  const p = await ctx.newPage();
  await p.goto(BASE + "/");
  const caixas = await p.$$eval(".secretaria .nota", (ns) => ns.map((n) => { const r = n.getBoundingClientRect(); return { top: r.top, bottom: r.bottom, o: getComputedStyle(n).opacity }; }));
  verificar(caixas.length === 6 && caixas.every((c) => c.o === "1"), "movimento reduzido: as 6 notas visíveis");
  const cruzam = caixas.some((a, i) => caixas.some((b, j) => i < j && a.top < b.bottom - 1 && b.top < a.bottom - 1));
  verificar(!cruzam, "movimento reduzido: as notas não se sobrepõem");
  await ctx.close();
}

{
  const ctx = await browser.newContext({ colorScheme: "dark" });
  const p = await ctx.newPage();
  await p.goto(BASE + "/");
  const tema = await p.evaluate(() => document.documentElement.getAttribute("data-theme"));
  verificar(tema === "ambar", `sistema escuro sem escolha guardada: abre em âmbar (${tema})`);
  await ctx.close();
}

{
  const ctx = await browser.newContext({ viewport: { width: 1180, height: 800 } });
  const p = await ctx.newPage();
  await p.goto(BASE + "/");
  const offset = () => p.$eval('svg[aria-label^="Planta da rede"] .traco', (t) => parseFloat(getComputedStyle(t).strokeDashoffset));
  const antes = await offset();
  await p.$eval('svg[aria-label^="Planta da rede"]', (s) => s.scrollIntoView({ block: "center" }));
  await p.waitForTimeout(400);
  const depois = await offset();
  verificar(antes > 0.5 && depois < antes, `o desenho da rede avança com o scroll (${antes} → ${depois})`);
  await ctx.close();
}

{
  const ctx = await browser.newContext({ viewport: { width: 360, height: 740 } });
  const p = await ctx.newPage();
  for (const r of ROTAS) {
    await p.goto(BASE + r);
    await p.addStyleTag({ content: "html{font-size:200% !important}" });
    const largura = await p.evaluate(() => document.documentElement.scrollWidth);
    verificar(largura <= 360, `letra a 200%, 360px ${r}: sem deslizar para o lado (${largura})`);
  }
  await ctx.close();
}

await browser.close();
if (falhas.length) { console.error(`\n${falhas.length} falha(s).`); process.exit(1); }
console.log("\nTodos os testes de ecrã passaram.");
