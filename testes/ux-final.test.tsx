import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import Inicio from "@/app/page";
import { CAL_URL } from "@/conteudo/site";

describe("revisão UX final", () => {
  it("há botão de marcar a cada parte da página inicial (5 na página, mais o do cabeçalho)", () => {
    const h = renderToStaticMarkup(<Inicio />);
    expect(h.split(`href="${CAL_URL}"`).length - 1).toBeGreaterThanOrEqual(5);
  });
  it("os cartões de serviço dizem que são ligações", () => {
    expect((renderToStaticMarkup(<Inicio />).match(/Ver o que faço nesta área/g) ?? []).length).toBe(4);
  });
  it("as ligações no texto são sublinhadas e o foco vê-se nos blocos de cor", () => {
    const css = readFileSync(`${process.cwd()}/src/app/globals.css`, "utf8");
    expect(css).toMatch(/main p a[^{]*\{[^}]*text-decoration: underline/);
    expect(css).toMatch(/\[data-cor\]:focus-visible\s*\{[^}]*outline-offset: -8px/);
  });
  it("o link do Cal.com é o público", () => {
    expect(CAL_URL).toBe("https://cal.com/diogo-monteiro-mjpwqx/30min");
  });
});
