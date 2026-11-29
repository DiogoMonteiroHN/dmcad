import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { jsonLd } from "@/lib/json-ld";
import Privacidade from "@/app/privacidade/page";
import { SITE_URL } from "@/conteudo/site";

describe("SEO", () => {
  it("o sitemap tem as 6 páginas", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toHaveLength(6);
    for (const r of ["/", "/programas-e-ia", "/redes-e-suporte", "/formacao", "/belessa", "/privacidade"]) {
      expect(urls).toContain(r === "/" ? SITE_URL : `${SITE_URL}${r}`);
    }
  });

  it("o robots deixa entrar e aponta para o sitemap", () => {
    const r = robots();
    expect(r.rules).toMatchObject({ userAgent: "*", allow: "/" });
    expect(r.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
  });

  it("os dados estruturados dizem onde se trabalha e quem fatura", () => {
    const g = JSON.stringify(jsonLd());
    expect(g).toContain("Distrito de Santarém");
    expect(g).toContain("Distrito de Lisboa");
    expect(g).toContain("Luckytarget, Lda.");
    expect(g).toContain("parentOrganization");
    expect(g).toContain('"@type":"LocalBusiness"');
    expect(g).not.toContain("ProfessionalService");
    const servico = (jsonLd()["@graph"] as Record<string, unknown>[]).find((n) => n["@type"] === "Service")!;
    expect(JSON.stringify(servico.provider)).toContain("luckytarget");
    expect(g).toContain("PT508725607");
    expect(g).toContain("Diogo Monteiro");
  });
});

describe("privacidade", () => {
  it("diz quem é responsável, fala do Cal.com e dos direitos", () => {
    const html = renderToStaticMarkup(<Privacidade />);
    expect(html).toContain("Luckytarget, Lda.");
    expect(html).toContain("Cal.com");
    expect(html).toContain("direitos");
  });
});

describe("terceira revisão técnica", () => {
  it("a descrição da página inicial cabe nos resultados de pesquisa (até 155 caracteres)", async () => {
    const { DESCRICAO } = await import("@/conteudo/site");
    expect(DESCRICAO.length).toBeLessThanOrEqual(155);
  });
  it("o sitemap usa uma data fixa, não a hora da construção", () => {
    expect(new Set(sitemap().map((e) => String(e.lastModified)))).toEqual(new Set(["2026-11-29"]));
  });
});
