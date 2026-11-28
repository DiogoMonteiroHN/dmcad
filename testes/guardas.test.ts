import { describe, expect, it } from "vitest";
import { encontrarPendentes, recursosDeFora } from "../scripts/guardas.mjs";

describe("guardas de publicação", () => {
  it("encontra o que falta confirmar", () => {
    expect(encontrarPendentes("<p>[a confirmar: x]</p><p>ok</p>")).toHaveLength(1);
    expect(encontrarPendentes("<p>[a tua foto]</p>")).toHaveLength(1);
    expect(encontrarPendentes("<p>tudo certo</p>")).toHaveLength(0);
  });

  it("encontra recursos carregados de fora, mas não ligações", () => {
    expect(recursosDeFora('<link rel="stylesheet" href="https://fonts.googleapis.com/x">', "dmcad.pt")).toHaveLength(1);
    expect(recursosDeFora('<script src="https://cdn.exemplo.com/a.js"></script>', "dmcad.pt")).toHaveLength(1);
    expect(recursosDeFora('<img src="https://dmcad.pt/a.png">', "dmcad.pt")).toHaveLength(0);
    expect(recursosDeFora('<a href="https://www.belessa.pt">', "dmcad.pt")).toHaveLength(0);
    expect(recursosDeFora('<script src="/_next/a.js"></script>', "dmcad.pt")).toHaveLength(0);
  });
});
