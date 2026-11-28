import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { encontrarPendentes } from "./guardas.mjs";

const estrito = process.env.VERCEL_ENV === "production" || process.argv.includes("--estrito");
const paginas = readdirSync("out", { recursive: true }).filter((f) => String(f).endsWith(".html"));
const achados = paginas.flatMap((f) => [...new Set(encontrarPendentes(readFileSync(join("out", String(f)), "utf8")))].map((p) => `${f}: ${p}`));

if (achados.length) {
  console.log(`Por confirmar antes de publicar (${achados.length}):\n  ${achados.join("\n  ")}`);
  if (estrito) {
    console.error("Publicação parada: há textos por confirmar.");
    process.exit(1);
  }
} else {
  console.log("Sem textos por confirmar.");
}
