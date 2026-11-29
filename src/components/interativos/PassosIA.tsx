"use client";

import { useState } from "react";
import { proximoPasso, ROTULOS_PASSO, type Passo } from "@/lib/passos";
import "./interativos.css";

export function PassosIA() {
  const [passo, setPasso] = useState<Passo>(1);
  return (
    <div className="cartao flex flex-col gap-3 border border-linha p-5">
      <span className="font-mono text-[0.875rem] text-tinta-suave"><span aria-hidden="true">{"// "}</span>{"exemplo: um pedido de orçamento que chega por email"}</span>
      <button type="button" className="botao-figura" onClick={() => setPasso(proximoPasso(passo))}>
        {ROTULOS_PASSO[passo]}
      </button>
      <div aria-live="polite" className="flex flex-col gap-3">
        <div className="figura-passo">
          <strong className="font-mono text-[0.875rem] text-tinta">Chegou um email</strong>
          <span className="text-[0.9375rem]">Bom dia, queria saber quanto custam 3 suportes iguais aos do ano passado e se ficam prontos até sexta.</span>
        </div>
        {passo >= 2 && (
          <div className="figura-passo">
            <strong className="font-mono text-[0.875rem] text-tinta">A IA resumiu</strong>
            <span className="text-[0.9375rem]">Cliente antigo. Quer 3 suportes. Prazo: sexta.</span>
          </div>
        )}
        {passo >= 3 && (
          <div className="figura-passo">
            <strong className="font-mono text-[0.875rem] text-tinta">A IA preparou a resposta</strong>
            <span className="text-[0.9375rem]">Bom dia! Já tenho o pedido do ano passado. Envio-lhe hoje o orçamento e digo-lhe se ficam prontos até sexta.</span>
            <span className="mt-1 flex items-center gap-2" aria-hidden="true">
              <span className="falso falso-cheio">aprovar</span>
              <span className="falso">mudar</span>
              <span className="font-mono text-[0.75rem] text-tinta-suave"><span aria-hidden="true">{"// "}</span>{"botões do programa, no exemplo"}</span>
            </span>
          </div>
        )}
        {passo >= 4 && (
          <p className="figura-passo m-0 font-mono text-[0.9375rem] font-bold text-tinta">
            Aprovaste, e a resposta seguiu. <span className="ok">ok</span>
          </p>
        )}
      </div>
    </div>
  );
}
