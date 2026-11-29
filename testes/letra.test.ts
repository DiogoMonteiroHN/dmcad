import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

function ficheiros(d: string): string[] {
  return readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? ficheiros(p) : [p]; });
}
const SRC = ficheiros(`${process.cwd()}/src`).filter((f) => /\.(tsx|css)$/.test(f));
// Texto dentro de desenhos SVG (escala com o desenho) e a etiqueta da mira ficam em px.
const EXCECOES = [/planta\.css$/];

describe("a letra cresce com o tamanho escolhido no browser", () => {
  it("não há tamanhos de letra fixos em px nas classes", () => {
    const achados = SRC.flatMap((f) => [...readFileSync(f, "utf8").matchAll(/text-\[[^\]]*\d+px[^\]]*\]/g)].map((m) => `${f}: ${m[0]}`));
    expect(achados).toEqual([]);
  });
  it("não há font ou font-size em px nos CSS (fora dos desenhos)", () => {
    const achados = SRC.filter((f) => f.endsWith(".css") && !EXCECOES.some((e) => e.test(f))).flatMap((f) =>
      readFileSync(f, "utf8").split("\n").filter((l) => !l.includes(".rede .rotulo") && !l.includes(".mira-texto") && /(font:[^;]*\d+px|font-size:\s*\d+px)/.test(l)).map((l) => `${f}: ${l.trim().slice(0, 80)}`),
    );
    expect(achados).toEqual([]);
  });
});
