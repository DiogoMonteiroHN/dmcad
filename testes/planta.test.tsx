import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { DesenhoRede, DesenhoPrograma, DesenhoPeca, Assinatura } from "@/components/planta/Desenhos";
import Inicio from "@/app/page";

const CSS = readFileSync(`${process.cwd()}/src/components/planta/planta.css`, "utf8");

describe("a planta técnica", () => {
  it.each([["rede", DesenhoRede], ["programa", DesenhoPrograma], ["peça", DesenhoPeca]] as const)("o desenho da %s é uma imagem descrita, feita de traços", (_, D) => {
    const h = renderToStaticMarkup(<D />);
    expect(h).toMatch(/role="img"[^>]*aria-label="[^"]+"/);
    expect((h.match(/class="traco"/g) ?? []).length).toBeGreaterThanOrEqual(4);
    const textos = [...h.matchAll(/<text[^>]*>(.*?)<\/text>/g)].map((m) => m[1]);
    for (const t of textos) expect(t).not.toMatch(/\d/);
  });

  it("a assinatura traça {dm}_ e a cota diz 30 min", () => {
    const h = renderToStaticMarkup(<Assinatura />);
    expect(h).toContain("dm");
    expect(h).toContain("30 min");
  });

  it("só anima onde o browser sabe ligar ao scroll e sem movimento reduzido", () => {
    const sup = CSS.indexOf("@supports (animation-timeline: view())");
    const media = CSS.indexOf("@media (prefers-reduced-motion: no-preference)");
    expect(sup).toBeGreaterThanOrEqual(0);
    expect(media).toBeGreaterThan(sup);
    for (const m of CSS.matchAll(/@keyframes|animation:/g)) expect(m.index!).toBeGreaterThan(media);
    expect(CSS).not.toMatch(/gradient|box-shadow|drop-shadow/);
  });

  it("a página inicial tem o fio, os três desenhos e a assinatura", () => {
    const h = renderToStaticMarkup(<Inicio />);
    expect(h).toContain('class="fio"');
    expect(h).toContain('class="fio-caneta"');
    for (const r of ["rede", "programa", "peça"]) expect(h).toMatch(new RegExp(`aria-label="[^"]*${r}`, "i"));
    expect(h).toContain("assinatura");
  });
});
