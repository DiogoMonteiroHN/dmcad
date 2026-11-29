import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { QuemSou } from "@/components/seccoes/QuemSou";

describe("Quem sou, pessoal", () => {
  const h = renderToStaticMarkup(<QuemSou />);
  it.each(["10 anos", "MS-DOS", "Windows 98", "MS\u2011DOS", "Informática de Gestão", "16 anos", "guitarra", "masterizar", "drone", "fábricas", "gráficas", "suporte informático"])("conta: %s", (t) => {
    expect(h).toContain(t);
  });
  it("tem o percurso em linhas de terminal, por ordem", () => {
    const linhas = [...h.matchAll(/data-percurso[^>]*>.*?<\/li>/g)];
    expect(linhas.length).toBeGreaterThanOrEqual(5);
    expect(h.indexOf("10 anos")).toBeLessThan(h.indexOf("16 anos"));
    expect(h.indexOf("16 anos")).toBeLessThan(h.indexOf("20 anos"));
  });
});
