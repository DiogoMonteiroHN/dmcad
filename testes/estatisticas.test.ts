import { describe, expect, it } from "vitest";
import { semParametros } from "@/lib/estatisticas";

describe("estatísticas sem identificar o clique", () => {
  it("tira os parâmetros do endereço antes de contar a visita", () => {
    expect(semParametros("https://www.dmcad.pt/belessa?utm_source=meta&fbclid=abc")).toBe("https://www.dmcad.pt/belessa");
    expect(semParametros("https://www.dmcad.pt/#departamentos")).toBe("https://www.dmcad.pt/");
    expect(semParametros("https://www.dmcad.pt/formacao")).toBe("https://www.dmcad.pt/formacao");
  });
});
