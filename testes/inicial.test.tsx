import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Inicio from "@/app/page";
import { CAL_URL, HN } from "@/conteudo/site";
import { FRASES } from "@/conteudo/frases";
import { PERGUNTAS } from "@/conteudo/perguntas";

const html = renderToStaticMarkup(<Inicio />);
const escapar = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const titulos = [...html.matchAll(/<h([12])[^>]*>(.*?)<\/h\1>/g)].map((m) => m[2].replace(/<[^>]+>/g, ""));

describe("página inicial", () => {
  it("tem as secções pela ordem do spec", () => {
    const esperados = ["O que me costumam dizer", "O que faço", "Como podia ser no teu negócio", "Um trabalho que fiz: o Belessa", "Como trabalho", "Quem sou", "Perguntas que me fazem", "A tua empresa não cabe num"];
    let pos = -1;
    for (const e of esperados) {
      const i = titulos.findIndex((t) => t.startsWith(e));
      expect(i, e).toBeGreaterThan(pos);
      pos = i;
    }
  });

  it("tem pelo menos 3 botões de marcar", () => {
    expect(html.split(`href="${escapar(CAL_URL)}"`).length - 1).toBeGreaterThanOrEqual(3);
  });

  it("cada frase leva ao seu destino", () => {
    for (const f of FRASES) expect(html).toContain(`href="${escapar(f.destino)}"`);
  });

  it("todas as respostas estão à vista", () => {
    expect(html).not.toContain("<details");
    for (const p of PERGUNTAS) expect(html).toContain(escapar(p.r).replace(/&quot;/g, '"'));
  });

  it("só a abertura e o fecho têm chavetas", () => {
    expect(titulos.filter((t) => t.includes("{"))).toHaveLength(2);
  });

  it("o fecho é encarnado e o Belessa azul", () => {
    expect(html).toMatch(/<section[^>]*id="marcar"[^>]*data-cor="encarnado"|<section[^>]*data-cor="encarnado"[^>]*id="marcar"/);
    expect(html).toMatch(/<section[^>]*data-cor="azul"[^>]*>(?:(?!<\/section>).)*o Belessa/s);
  });

  it("«Como trabalho» é uma sequência de 4 passos", () => {
    expect(html).toMatch(/<ol[^>]*>(?:(?!<\/ol>).)*?(<li[\s>](?:(?!<\/ol>).)*?){4}<\/ol>/s);
  });

  it("liga à HN uma vez fora do rodapé, sem números", () => {
    const linha = html.match(/<p[^>]*data-hn[^>]*>.*?<\/p>/s)?.[0] ?? "";
    expect(linha).toContain("grupo HN Hit Nails");
    expect(linha).toContain(HN.loja);
    expect(linha).toContain(HN.academy);
    expect(linha.replace(/<[^>]+>/g, "")).not.toMatch(/\d/);
  });
});
