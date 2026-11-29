import type { CSSProperties } from "react";
import "./secretaria.css";

const CORES = {
  encarnado: ["#C8102E", "#FFFFFF"],
  ambar: ["#FFB000", "#1A1208"],
  azul: ["#1B2A4A", "#F7F3EA"],
  verde: ["#1E5631", "#F7F3EA"],
} as const;

/** Por ordem arrumada. As posições de partida só existem na animação (spec §7). */
export const NOTAS: { texto: string; cor: keyof typeof CORES; dx: string; dy: string; r: string }[] = [
  { texto: "fatura n.º 23", cor: "encarnado", dx: "40%", dy: "40px", r: "-9deg" },
  { texto: "ligar à D. Rosa", cor: "ambar", dx: "-2%", dy: "60px", r: "7deg" },
  { texto: "encomenda de 12 caixas", cor: "azul", dx: "30%", dy: "70px", r: "-14deg" },
  { texto: "marcação às 15h00", cor: "verde", dx: "6%", dy: "40px", r: "11deg" },
  { texto: "orçamento da oficina", cor: "ambar", dx: "38%", dy: "20px", r: "-5deg" },
  { texto: "pagar ao fornecedor", cor: "encarnado", dx: "20%", dy: "-200px", r: "4deg" },
];

export function Secretaria() {
  return (
    <div className="secretaria" role="img" aria-label="Papéis espalhados numa secretária arrumam-se numa lista organizada">
      <span className="font-mono text-[0.9375rem] text-tinta-suave"><span aria-hidden="true">{"// "}</span>{"a tua mesa, segunda-feira às 9h00"}</span>
      {NOTAS.map((n, i) => {
        const [c, t] = CORES[n.cor];
        const estilo = { "--dx": n.dx, "--dy": n.dy, "--r": n.r, "--c": c, "--t": t, "--d": `${i * 0.12}s` } as CSSProperties;
        return (
          <div key={n.texto} className="nota" style={estilo}>
            <span>{n.texto}</span>
            <span className="ok">ok</span>
          </div>
        );
      })}
      <span className="estado">
        <span aria-hidden="true">&gt; </span>papelada arrumada <span className="ok">ok</span>
      </span>
    </div>
  );
}
