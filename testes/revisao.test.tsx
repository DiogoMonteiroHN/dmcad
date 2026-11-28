import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import Pagina from "@/app/[departamento]/page";
import { DEPARTAMENTOS } from "@/conteudo/departamentos";
import { PERGUNTAS } from "@/conteudo/perguntas";
import { QuemSou } from "@/components/seccoes/QuemSou";
import { lembrarUtm, urlMarcacao } from "@/lib/cal";

const ler = (f: string) => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");

describe("correções da revisão final", () => {
  it("o botão principal não muda de cor ao passar o rato (sem texto ilegível nos blocos)", () => {
    const hover = ler("src/app/globals.css").match(/a\.botao:hover\s*\{([^}]*)\}/g)?.join("") ?? "";
    expect(hover).not.toMatch(/background|color:\s*var\(--acao\)/);
  });

  it.each(DEPARTAMENTOS.map((d) => d.slug))("%s tem uma figura ou exemplo ao lado da lista", async (slug) => {
    const h = renderToStaticMarkup(await Pagina({ params: Promise.resolve({ departamento: slug }) }));
    expect(h).toMatch(/data-figura[^>]*>\s*<[a-z]/);
  });

  it("a origem do anúncio fica guardada ao mudar de página", () => {
    expect(lembrarUtm("?utm_source=meta")).toBe("?utm_source=meta");
    expect(lembrarUtm("")).toBe("?utm_source=meta");
  });

  it("um link de marcação inválido não rebenta a página", () => {
    expect(urlMarcacao("[a confirmar: link do Cal.com]", "?utm_source=meta")).toBe("[a confirmar: link do Cal.com]");
  });

  it("com movimento reduzido, «Ver os dados a circular» mostra os dados parados", () => {
    const css = ler("src/components/interativos/interativos.css");
    expect(css).toMatch(/prefers-reduced-motion:\s*reduce\)[^@]*\.rede\.a-circular \.pacote\s*\{[^}]*opacity:\s*1/);
  });

  it("«certificada» só aparece a dizer quem certifica", () => {
    const textos = [...DEPARTAMENTOS.flatMap((d) => [...d.itens.map((i) => i.texto), ...d.perguntas.map((q) => q.r)]), ...PERGUNTAS.map((q) => q.r)];
    for (const t of textos.filter((t) => /certificad/i.test(t))) expect(t).toContain("Moloni");
  });

  it("o «Quem sou» não promete tempos", () => {
    expect(renderToStaticMarkup(<QuemSou />)).not.toMatch(/em minutos/);
  });
});
