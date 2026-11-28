// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import NaoEncontrada from "@/app/not-found";
import Inicio from "@/app/page";
import Privacidade from "@/app/privacidade/page";
import { Cabecalho } from "@/components/estrutura/Cabecalho";
import { Abertura } from "@/components/seccoes/Abertura";
import { AbasRamos } from "@/components/interativos/AbasRamos";
import { RAMOS } from "@/conteudo/ramos";
import { MADEIN3D, TITULO_ABERTURA } from "@/conteudo/site";

afterEach(cleanup);
const ler = (f: string) => readFileSync(`${process.cwd()}/${f}`, "utf8");

describe("pontos menores da revisão", () => {
  it("a página de erro está em português e leva ao início", () => {
    const h = renderToStaticMarkup(<NaoEncontrada />);
    expect(h).toContain("Esta página não existe");
    expect(h).toContain('href="/"');
  });

  it("há ícone {dm} no separador", () => {
    expect(existsSync(`${process.cwd()}/src/app/icon.svg`)).toBe(true);
    expect(ler("src/app/icon.svg")).toContain("dm");
  });

  it("o escritório leva aos programas e IA", () => {
    expect(RAMOS.find((r) => r.id === "escritorio")?.destino).toBe("/programas-e-ia");
  });

  it("as abas respondem a Home e End", () => {
    render(<AbasRamos ramos={RAMOS} />);
    const abas = () => screen.getAllByRole("tab");
    fireEvent.keyDown(abas()[0], { key: "End" });
    expect(abas()[RAMOS.length - 1].getAttribute("aria-selected")).toBe("true");
    fireEvent.keyDown(abas()[RAMOS.length - 1], { key: "Home" });
    expect(abas()[0].getAttribute("aria-selected")).toBe("true");
  });

  it("o botão do ecrã escuro não está no menu dos serviços", () => {
    const h = renderToStaticMarkup(<Cabecalho />);
    const menu = h.match(/<nav[^>]*aria-label="Serviços"[^>]*>.*?<\/nav>/s)?.[0] ?? "";
    expect(menu).not.toContain("Ecrã escuro");
    expect(h).toContain("Ecrã escuro");
  });

  it("a animação do título acompanha o comprimento de cada linha", () => {
    const h = renderToStaticMarkup(<Abertura />);
    for (const l of TITULO_ABERTURA) expect(h).toContain(`--n:${l.length}`);
    const css = ler("src/components/seccoes/abertura.css");
    expect(css).not.toMatch(/15ch|steps\(15\)/);
  });

  it("a peça 3D aparece na página inicial, com ligação à madein3d", () => {
    const h = renderToStaticMarkup(<Inicio />);
    expect(h).toContain("Imprimir a peça");
    expect(h).toContain(`href="${MADEIN3D}"`);
  });

  it("a privacidade diz a base legal de cada tratamento", () => {
    const h = renderToStaticMarkup(<Privacidade />);
    expect(h).toContain("art. 6.º/1-b");
    expect(h).toContain("art. 6.º/1-f");
  });
});
