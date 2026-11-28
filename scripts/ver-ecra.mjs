// node scripts/ver-ecra.mjs <rota> <largura> [escuro] [reduzido] → capturas/<nome>.png
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const [rota = "/", largura = "1180", ...opcoes] = process.argv.slice(2);
const escuro = opcoes.includes("escuro");
const reduzido = opcoes.includes("reduzido");
mkdirSync("capturas", { recursive: true });
const nome = `capturas/${rota === "/" ? "inicio" : rota.replace(/\//g, "")}-${largura}${escuro ? "-escuro" : ""}${reduzido ? "-reduzido" : ""}.png`;

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: Number(largura), height: 800 }, deviceScaleFactor: 1, colorScheme: escuro ? "dark" : "light", reducedMotion: reduzido ? "reduce" : "no-preference" });
const p = await ctx.newPage();
await p.goto((process.env.BASE ?? "http://localhost:3200") + rota);
await p.waitForTimeout(reduzido ? 300 : 9500);
await p.screenshot({ path: nome, fullPage: true, animations: "disabled" });
await browser.close();
console.log(nome);
