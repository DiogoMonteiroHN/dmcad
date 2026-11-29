"use client";

import { ESCOLHAS } from "@/lib/escolha";
import { DEPARTAMENTOS } from "@/conteudo/departamentos";
import { useEscolha } from "./EscolhaProvider";
import "./terminal.css";

export function TerminalEscolha() {
  const { escolha, escolher } = useEscolha();
  const dep = DEPARTAMENTOS.find((d) => d.slug === escolha);
  return (
    <div className="terminal-escolha cartao">
      <p className="m-0 font-mono text-[0.9375rem] text-tinta-suave"><span aria-hidden="true">{"// "}</span>{"escolhe a frase que é tua"}</p>
      <div className="flex flex-col gap-2">
        {ESCOLHAS.map((e) => (
          <button key={e.slug} type="button" aria-pressed={escolha === e.slug} className="escolha" onClick={() => escolher(e.slug)}>
            <span aria-hidden="true">&gt; </span>
            {e.frase}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="saida">
        {dep && (
          <div key={dep.slug} className="flex flex-col gap-1">
            <span className="linha-saida"><span aria-hidden="true">&gt; </span>a procurar o que te resolve isto <span className="ok">ok</span></span>
            <span className="linha-saida l2"><span aria-hidden="true">&gt; </span>{dep.titulo} <span className="ok">ok</span></span>
            <a href="#departamentos" className="linha-saida l3"><span aria-hidden="true">&gt; </span>ver o que faço por ti<span aria-hidden="true">_</span></a>
          </div>
        )}
      </div>
    </div>
  );
}
