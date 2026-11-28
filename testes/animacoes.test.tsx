// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { readFileSync } from "node:fs";
import { cleanup, render } from "@testing-library/react";
import { MiraCad, coordenadas } from "@/components/estrutura/MiraCad";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
const CSS = readFileSync(`${process.cwd()}/src/app/globals.css`, "utf8");

function media(fino: boolean, reduzido: boolean) {
  vi.stubGlobal("matchMedia", (q: string) => ({
    matches: q.includes("pointer: fine") ? fino : q.includes("reduce") ? reduzido : false,
    addEventListener() {}, removeEventListener() {},
  }));
}

describe("mira CAD", () => {
  it("escreve as coordenadas com 4 algarismos", () => {
    expect(coordenadas(12, 230)).toBe("x 0012  y 0230");
  });
  it("aparece com rato e sem movimento reduzido", () => {
    media(true, false);
    const { container } = render(<MiraCad />);
    expect(container.querySelector(".mira")).not.toBeNull();
  });
  it("não aparece no telemóvel nem com movimento reduzido", () => {
    media(false, false);
    expect(render(<MiraCad />).container.querySelector(".mira")).toBeNull();
    cleanup();
    media(true, true);
    expect(render(<MiraCad />).container.querySelector(".mira")).toBeNull();
  });
});

describe("cotas dos títulos e cantos dos botões", () => {
  it("a cota do título só se desenha com scroll e sem movimento reduzido", () => {
    const i = CSS.indexOf(".cota-titulo-linha {");
    expect(i).toBeGreaterThan(0);
    const anim = CSS.indexOf("animation: cota-desenhar");
    expect(anim).toBeGreaterThan(CSS.indexOf("@supports (animation-timeline: view())"));
  });
  it("os botões ganham cantos de seleção ao passar o rato e com o teclado", () => {
    expect(CSS).toMatch(/\.botao:hover::before|\.botao:focus-visible::before/);
    expect(CSS).not.toMatch(/gradient|box-shadow/);
  });
});
