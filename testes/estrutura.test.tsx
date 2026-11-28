import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { temaInicial } from "@/lib/tema";
import { urlMarcacao } from "@/lib/cal";
import { Cabecalho } from "@/components/estrutura/Cabecalho";
import { Rodape } from "@/components/estrutura/Rodape";
import { BotaoMarcar } from "@/components/marca/BotaoMarcar";
import { CAL_URL } from "@/conteudo/site";
import { DEPARTAMENTOS } from "@/conteudo/departamentos";

const escapar = (s: string) => s.replace(/&/g, "&amp;");

describe("temaInicial", () => {
  it.each([
    ["ambar", false, "ambar"],
    [null, true, "ambar"],
    [null, false, "campino"],
    ["lixo", false, "campino"],
    ["campino", true, "campino"],
  ] as const)("guardado=%s, prefere escuro=%s → %s", (g, e, r) => {
    expect(temaInicial(g, e)).toBe(r);
  });
});

describe("urlMarcacao", () => {
  it("passa só os utm_*", () => {
    expect(urlMarcacao("https://cal.com/x", "?utm_source=meta&foo=1")).toBe("https://cal.com/x?utm_source=meta");
  });
  it("sem utm devolve o link tal como está", () => {
    expect(urlMarcacao("https://cal.com/x", "")).toBe("https://cal.com/x");
  });
});

describe("estrutura", () => {
  it("o botão de marcar é uma ligação simples para o Cal.com", () => {
    const html = renderToStaticMarkup(<BotaoMarcar />);
    expect(html).toContain(`href="${escapar(CAL_URL)}"`);
    expect(html).toContain("data-marcar");
    expect(html).toContain("Marcar conversa");
  });

  it("o cabeçalho diz de quem é, leva aos departamentos e tem o botão de marcar", () => {
    const html = renderToStaticMarkup(<Cabecalho />);
    expect(html).toContain("do grupo HN Hit Nails");
    expect(html).toContain(`href="${escapar(CAL_URL)}"`);
    for (const d of DEPARTAMENTOS) expect(html).toContain(`href="/${d.slug}"`);
  });

  it("o rodapé identifica a Luckytarget e liga ao que é obrigatório", () => {
    const html = renderToStaticMarkup(<Rodape />);
    expect(html).toContain('href="mailto:diogo.monteiro@hnhitnails.com"');
    expect(html).toContain('href="tel:+351927243450"');
    for (const t of ["Luckytarget, Lda.", "508 725 607", 'href="/privacidade"', "https://www.livroreclamacoes.pt", "https://www.hnhitnails.com", "https://academy.hnhitnails.com"]) {
      expect(html).toContain(t);
    }
  });
});
