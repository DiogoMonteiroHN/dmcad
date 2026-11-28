// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { proximoPasso, ROTULOS_PASSO } from "@/lib/passos";
import { PassosIA } from "@/components/interativos/PassosIA";
import { Rede } from "@/components/interativos/Rede";
import { AbasRamos } from "@/components/interativos/AbasRamos";
import { PecaCss } from "@/components/interativos/PecaCss";
import { RAMOS } from "@/conteudo/ramos";

afterEach(cleanup);

describe("passos", () => {
  it("avança de 1 a 4 e volta ao 1", () => {
    expect([1, 2, 3, 4].map((n) => proximoPasso(n as 1 | 2 | 3 | 4))).toEqual([2, 3, 4, 1]);
    expect(ROTULOS_PASSO[1]).toBe("Ver o que a IA faz");
  });
});

describe("PassosIA", () => {
  it("começa no email e chega ao envio em 3 cliques, anunciando cada passo", () => {
    const { container } = render(<PassosIA />);
    expect(screen.queryByText(/A IA resumiu/)).toBeNull();
    expect(container.querySelector('[aria-live="polite"]')).not.toBeNull();
    for (let i = 0; i < 3; i++) fireEvent.click(screen.getByRole("button"));
    expect(screen.getByText(/Aprovaste, e a resposta seguiu\./)).toBeTruthy();
    expect(screen.getByRole("button").textContent).toBe("Ver outra vez");
  });
});

describe("Rede", () => {
  it("anima por botão, sem foco no desenho e com fios que se veem", () => {
    const { container } = render(<Rede />);
    const botao = screen.getByRole("button", { name: "Ver os dados a circular" });
    expect(container.querySelector("svg")?.getAttribute("tabindex")).toBeNull();
    expect(container.innerHTML).not.toContain("#DCD5C6");
    fireEvent.click(botao);
    expect(botao.getAttribute("aria-pressed")).toBe("true");
  });
});

describe("AbasRamos", () => {
  it("é um conjunto de separadores navegável com o teclado", () => {
    render(<AbasRamos ramos={RAMOS} />);
    expect(screen.getByRole("tablist")).toBeTruthy();
    const abas = screen.getAllByRole("tab");
    expect(abas).toHaveLength(5);
    expect(abas[0].getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tabpanel").textContent).toContain("caderno junto ao telefone");
    fireEvent.keyDown(abas[0], { key: "ArrowRight" });
    expect(screen.getAllByRole("tab")[1].getAttribute("aria-selected")).toBe("true");
  });

  it("o salão ou clínica leva ao Belessa", () => {
    render(<AbasRamos ramos={RAMOS} />);
    fireEvent.click(screen.getByRole("tab", { name: "Salão ou clínica" }));
    expect(screen.getByRole("tabpanel").querySelector('a[href="/belessa"]')).not.toBeNull();
  });
});

describe("PecaCss", () => {
  it("imprime por botão, sem foco no desenho", () => {
    const { container } = render(<PecaCss />);
    expect(screen.getByRole("button", { name: "Imprimir a peça" })).toBeTruthy();
    expect(container.querySelector("[tabindex]")).toBeNull();
  });
});

describe("nenhuma figura pede o rato", () => {
  it.each([<PassosIA key="a" />, <Rede key="b" />, <AbasRamos key="c" ramos={RAMOS} />, <PecaCss key="d" />])("sem «passa o rato» (%#)", (el) => {
    const { container } = render(el);
    expect(container.textContent).not.toMatch(/passa o rato/i);
  });
});
