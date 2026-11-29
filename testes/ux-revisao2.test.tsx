// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { sobreDesenho } from "@/components/estrutura/MiraCad";
import { PassosIA } from "@/components/interativos/PassosIA";
import { Cabecalho } from "@/components/estrutura/Cabecalho";
import { QuemSou } from "@/components/seccoes/QuemSou";
import { SaltarConteudo } from "@/components/estrutura/SaltarConteudo";

afterEach(cleanup);
const ler = (f: string) => readFileSync(`${process.cwd()}/${f}`, "utf8");

describe("segunda revisão de UX", () => {
  it("a mira só aparece sobre os desenhos", () => {
    document.body.innerHTML = '<svg class="planta"><rect id="r"/></svg><p id="t">texto</p><a id="b">botão</a>';
    expect(sobreDesenho(document.getElementById("r"))).toBe(true);
    expect(sobreDesenho(document.getElementById("t"))).toBe(false);
    expect(sobreDesenho(document.getElementById("b"))).toBe(false);
    expect(sobreDesenho(null)).toBe(false);
  });

  it("o botão do exemplo da IA fica antes dos passos (não foge ao carregar)", () => {
    const { container } = render(<PassosIA />);
    const botao = container.querySelector("button")!;
    const passos = container.querySelector('[aria-live="polite"]')!;
    expect(botao.compareDocumentPosition(passos) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    fireEvent.click(botao);
    fireEvent.click(botao);
    expect(container.textContent).toContain("botões do programa, no exemplo");
  });

  it("com movimento reduzido, o botão da peça não aparece (não faria nada)", () => {
    expect(ler("src/components/interativos/interativos.css")).toMatch(/prefers-reduced-motion: reduce\)[^@]*\.so-com-movimento\s*\{\s*display:\s*none/);
  });

  it("a escolha do terminal marca-se com tracejado, diferente do foco", () => {
    expect(ler("src/app/globals.css")).toMatch(/\.dep\[data-escolhido\]\s*\{[^}]*dashed/);
  });

  it("há ligação para saltar para o conteúdo e todas as páginas têm main#conteudo", () => {
    const h = renderToStaticMarkup(<SaltarConteudo />);
    expect(h).toContain('href="#conteudo"');
    for (const f of ["src/app/page.tsx", "src/components/seccoes/PaginaDepartamento.tsx", "src/app/privacidade/page.tsx", "src/app/not-found.tsx"]) {
      expect(ler(f)).toMatch(/<main id="conteudo"/);
    }
  });

  it("no telemóvel o menu diz Programas e o tema é um ícone com nome", () => {
    render(<Cabecalho />);
    expect(screen.getByText("Programas")).toBeTruthy();
    expect(screen.getByRole("button", { name: /Mudar para ecrã (escuro|claro)/ })).toBeTruthy();
  });

  it("a foto do Quem sou não tem bloco deslocado a fazer de sombra", () => {
    expect(renderToStaticMarkup(<QuemSou />)).not.toMatch(/translate-x-3/);
  });
});

describe("terceira revisão de UX", () => {
  it("os sinais > e // e o cursor _ não são lidos pelos leitores de ecrã", () => {
    const h = renderToStaticMarkup(<QuemSou />);
    expect(h).toMatch(/<span aria-hidden="true" class="pisca/);
    expect(h).toMatch(/aria-hidden="true"[^>]*>[\s\S]*o meu percurso/);
  });
  it("a caixa do percurso põe a etiqueta por cima no telemóvel", () => {
    expect(renderToStaticMarkup(<QuemSou />)).toMatch(/data-percurso="[^"]*" class="flex flex-col/);
  });
});
