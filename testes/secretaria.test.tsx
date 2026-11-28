import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { Secretaria, NOTAS } from "@/components/seccoes/Secretaria";
import { Abertura } from "@/components/seccoes/Abertura";

/** Devolve o conteúdo de cada bloco que começa em `inicio` (chavetas equilibradas). */
function blocos(css: string, inicio: string): string[] {
  const res: string[] = [];
  let i = css.indexOf(inicio);
  while (i >= 0) {
    let j = css.indexOf("{", i) + 1;
    let nivel = 1;
    const comeco = j;
    while (nivel > 0) {
      if (css[j] === "{") nivel++;
      if (css[j] === "}") nivel--;
      j++;
    }
    res.push(css.slice(comeco, j - 1));
    i = css.indexOf(inicio, j);
  }
  return res;
}

const CSS = readFileSync(new URL("../src/components/seccoes/secretaria.css", import.meta.url), "utf8");

describe("secretária", () => {
  it("mostra as 6 notas já arrumadas, cada uma com ok, e a conclusão", () => {
    const html = renderToStaticMarkup(<Secretaria />);
    let pos = -1;
    for (const n of NOTAS) {
      const i = html.indexOf(n.texto);
      expect(i).toBeGreaterThan(pos);
      pos = i;
    }
    expect(NOTAS).toHaveLength(6);
    expect(html.match(/>ok</g)?.length).toBeGreaterThanOrEqual(6);
    expect(html).toContain("papelada arrumada");
    expect(html).toMatch(/role="img"[^>]*aria-label="[^"]+"/);
  });

  it("só anima sem movimento reduzido, duas vezes, e só com transform e opacidade", () => {
    const total = (CSS.match(/@keyframes/g) ?? []).length;
    const dentro = blocos(CSS, "@media (prefers-reduced-motion: no-preference)").join("\n");
    expect(total).toBeGreaterThan(0);
    expect((dentro.match(/@keyframes/g) ?? []).length).toBe(total);
    expect(CSS).toContain("animation-iteration-count: 2");
    for (const k of blocos(CSS, "@keyframes")) expect(k).not.toMatch(/\b(left|top)\s*:/);
  });
});

describe("abertura", () => {
  it("tem o título e o botão de marcar antes do segundo parágrafo", () => {
    const html = renderToStaticMarkup(<Abertura />);
    expect(html).toMatch(/<h1[^>]*>.*Menos papelada\./);
    const botao = html.indexOf("data-marcar");
    const paragrafos = [...html.matchAll(/<p[\s>]/g)].map((m) => m.index!);
    expect(botao).toBeGreaterThan(0);
    expect(paragrafos.length).toBeGreaterThanOrEqual(2);
    expect(botao).toBeLessThan(paragrafos[1]);
  });
});
