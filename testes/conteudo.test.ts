import { describe, expect, it } from "vitest";
import { pendente } from "@/lib/pendentes";
import * as site from "@/conteudo/site";
import { DEPARTAMENTOS } from "@/conteudo/departamentos";
import { RAMOS } from "@/conteudo/ramos";
import { FRASES } from "@/conteudo/frases";
import { PERGUNTAS } from "@/conteudo/perguntas";

function textos(valor: unknown): string[] {
  if (typeof valor === "string") return [valor];
  if (Array.isArray(valor)) return valor.flatMap(textos);
  if (valor && typeof valor === "object") return Object.values(valor).flatMap(textos);
  return [];
}

const { TITULO_ABERTURA, TITULO_FECHO, ...resto } = site;
const TODOS = textos([resto, DEPARTAMENTOS, RAMOS, FRASES, PERGUNTAS]);

describe("conteúdo", () => {
  it("tem os quatro departamentos, por esta ordem", () => {
    expect(DEPARTAMENTOS.map((d) => d.slug)).toEqual(["programas-e-ia", "redes-e-suporte", "formacao", "belessa"]);
  });

  it.each(["«", "»", "num minuto", "→", " · "])("nenhum texto tem «%s»", (proibido) => {
    expect(TODOS.filter((t) => t.includes(proibido))).toEqual([]);
  });

  it("só a abertura e o fecho levam chavetas", () => {
    expect(TODOS.filter((t) => t.includes("{"))).toEqual([]);
    expect(textos(TITULO_ABERTURA).some((t) => t.includes("{"))).toBe(true);
    expect(TITULO_FECHO).toContain("{");
  });

  it("o salão ou clínica leva ao Belessa e os outros ramos a um departamento", () => {
    const slugs = DEPARTAMENTOS.map((d) => `/${d.slug}`);
    expect(RAMOS.find((r) => r.id === "salao")?.destino).toBe("/belessa");
    for (const r of RAMOS) expect(slugs).toContain(r.destino);
    for (const f of FRASES) expect([...slugs, site.MADEIN3D]).toContain(f.destino);
  });

  it("nas redes, cada item diz se é no local ou à distância", () => {
    const redes = DEPARTAMENTOS.find((d) => d.slug === "redes-e-suporte")!;
    expect(redes.itens.every((i) => i.onde)).toBe(true);
  });

  it("marca o que falta confirmar", () => {
    expect(pendente("x")).toBe("[a confirmar: x]");
  });
});
