// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { ESCOLHAS, ramoDaEscolha } from "@/lib/escolha";
import { EscolhaProvider } from "@/components/escolha/EscolhaProvider";
import { TerminalEscolha } from "@/components/escolha/TerminalEscolha";
import { Departamentos } from "@/components/seccoes/Departamentos";
import { AbasRamos } from "@/components/interativos/AbasRamos";
import { DEPARTAMENTOS } from "@/conteudo/departamentos";
import { RAMOS } from "@/conteudo/ramos";

afterEach(cleanup);

describe("escolhas do terminal", () => {
  it("há uma escolha por departamento, cada uma com ramo existente", () => {
    expect(ESCOLHAS.map((e) => e.slug).sort()).toEqual(DEPARTAMENTOS.map((d) => d.slug).sort());
    for (const e of ESCOLHAS) expect(RAMOS.map((r) => r.id)).toContain(ramoDaEscolha(e.slug));
    expect(ramoDaEscolha("belessa")).toBe("salao");
  });

  it("o terminal tem 4 botões e anuncia a resposta", () => {
    const { container } = render(<EscolhaProvider><TerminalEscolha /></EscolhaProvider>);
    expect(screen.getAllByRole("button")).toHaveLength(4);
    expect(container.querySelector('[aria-live="polite"]')).not.toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /a rede está sempre a cair/ }));
    expect(screen.getByRole("button", { name: /a rede está sempre a cair/ }).getAttribute("aria-pressed")).toBe("true");
    expect(container.querySelector('[aria-live="polite"]')?.textContent).toContain("Redes, computadores e suporte");
  });

  it("a escolha põe o departamento certo em primeiro e muda o ramo das abas", () => {
    render(
      <EscolhaProvider>
        <TerminalEscolha />
        <Departamentos />
        <AbasRamos ramos={RAMOS} />
      </EscolhaProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: /tenho um salão ou clínica/ }));
    const titulos = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(titulos[0]).toBe(DEPARTAMENTOS.find((d) => d.slug === "belessa")!.titulo);
    expect(screen.getByRole("tab", { name: "Salão ou clínica" }).getAttribute("aria-selected")).toBe("true");
  });

  it("sem escolha, a ordem fica a de sempre", () => {
    render(<EscolhaProvider><Departamentos /></EscolhaProvider>);
    expect(screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual(DEPARTAMENTOS.map((d) => d.titulo));
  });
});
