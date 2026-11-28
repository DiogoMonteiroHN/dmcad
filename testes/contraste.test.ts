import { describe, expect, it } from "vitest";
import { razaoDeContraste } from "@/lib/contraste";

const PARES: [string, string, number, string][] = [
  ["#1B2A4A", "#F7F3EA", 4.5, "campino: tinta sobre fundo"],
  ["#4A5670", "#F7F3EA", 4.5, "campino: tinta-suave sobre fundo"],
  ["#FFFFFF", "#C8102E", 4.5, "botão campino"],
  ["#FFB000", "#1A1208", 4.5, "âmbar: tinta sobre fundo"],
  ["#FFD580", "#1A1208", 4.5, "âmbar: texto"],
  ["#C98A00", "#1A1208", 4.5, "âmbar: tinta-suave"],
  ["#1A1208", "#FFB000", 4.5, "botão âmbar"],
  ["#FFFFFF", "#C8102E", 4.5, "bloco encarnado: texto"],
  ["#FFE3E7", "#C8102E", 4.5, "bloco encarnado: suave"],
  ["#FFD580", "#C8102E", 3, "bloco encarnado: chaveta (só título grande)"],
  ["#F7F3EA", "#1B2A4A", 4.5, "bloco azul: texto"],
  ["#B9C2D6", "#1B2A4A", 4.5, "bloco azul: suave"],
  ["#F7F3EA", "#1E5631", 4.5, "bloco verde: texto"],
  ["#CFE3D5", "#1E5631", 4.5, "bloco verde: suave"],
  ["#1A1208", "#FFB000", 4.5, "bloco âmbar: texto"],
  ["#4A3200", "#FFB000", 4.5, "bloco âmbar: suave"],
  ["#1E5631", "#FFB000", 4.5, "bloco âmbar: chaveta"],
  ["#4A5670", "#FFFDF8", 3, "fio da rede"],
  ["#FFD580", "#241A0C", 4.5, "cartão no tema âmbar"],
];

describe("razaoDeContraste", () => {
  it("dá 21 entre branco e preto", () => {
    expect(razaoDeContraste("#FFFFFF", "#000000")).toBeCloseTo(21, 1);
  });
  it.each(PARES)("%s sobre %s ≥ %s (%s)", (texto, fundo, minimo) => {
    expect(razaoDeContraste(texto, fundo)).toBeGreaterThanOrEqual(minimo);
  });
});
