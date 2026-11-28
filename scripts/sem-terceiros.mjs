import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { recursosDeFora } from "./guardas.mjs";

const paginas = readdirSync("out", { recursive: true }).filter((f) => String(f).endsWith(".html"));
const achados = paginas.flatMap((f) => recursosDeFora(readFileSync(join("out", String(f)), "utf8"), "dmcad.pt").map((u) => `${f}: ${u}`));

if (achados.length) {
  console.error(`A página carrega coisas de fora:\n  ${achados.join("\n  ")}`);
  process.exit(1);
}
console.log("Nada carregado de fora.");
