import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Pagina, { generateMetadata, generateStaticParams, dynamicParams } from "@/app/[departamento]/page";
import { DEPARTAMENTOS } from "@/conteudo/departamentos";
import { BELESSA, CAL_URL, CODIGO_REVENDEDOR } from "@/conteudo/site";

const escapar = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
async function html(slug: string) {
  return renderToStaticMarkup(await Pagina({ params: Promise.resolve({ departamento: slug }) }));
}
const externas = (h: string) => [...h.matchAll(/href="(https?:[^"]+)"/g)].map((m) => m[1]).filter((u) => !u.startsWith(escapar(CAL_URL)));

describe("páginas de departamento", () => {
  it("gera só os quatro departamentos", () => {
    expect(generateStaticParams().map((p) => p.departamento)).toEqual(DEPARTAMENTOS.map((d) => d.slug));
    expect(dynamicParams).toBe(false);
  });

  it.each(DEPARTAMENTOS.map((d) => [d.slug, d] as const))("%s: título, palavras simples, cor e botões", async (slug, d) => {
    const h = await html(slug);
    expect(h).toMatch(new RegExp(`<h1[^>]*>${d.titulo}</h1>`));
    expect(h).toContain("Em palavras simples");
    expect(h).toContain(`data-cor="${d.cor}"`);
    expect(h.split(`href="${escapar(CAL_URL)}"`).length - 1).toBeGreaterThanOrEqual(2);
    const meta = await generateMetadata({ params: Promise.resolve({ departamento: slug }) });
    expect(meta.title).toBe(d.titulo);
    expect(meta.description).toBe(d.descricao);
  });

  it("programas e IA mostra o exemplo do email; redes mostra o esquema e onde se faz", async () => {
    expect(await html("programas-e-ia")).toContain("Ver o que a IA faz");
    const redes = await html("redes-e-suporte");
    expect(redes).toContain("Ver os dados a circular");
    expect(redes).toContain("no local");
    expect(redes).toContain("à distância");
  });

  it("o Belessa tem a ajuda a começar e a adesão com o código de revendedor", async () => {
    const h = await html("belessa");
    expect(h).toContain(`href="${escapar(`${BELESSA.aderir}?convite=${CODIGO_REVENDEDOR}`)}"`);
    expect(h).toContain("Aderir sozinho no Belessa");
  });

  it("só o Belessa tem ligações para fora", async () => {
    for (const d of DEPARTAMENTOS) {
      const h = await html(d.slug);
      if (d.slug === "belessa") expect(externas(h).length).toBeGreaterThan(0);
      else expect(externas(h)).toEqual([]);
    }
  });
});
