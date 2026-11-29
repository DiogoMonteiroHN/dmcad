"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import type { Ramo } from "@/conteudo/ramos";
import { useEscolha } from "@/components/escolha/EscolhaProvider";
import { ramoDaEscolha } from "@/lib/escolha";
import "./interativos.css";

const NOMES_DESTINO: Record<string, string> = {
  "/programas-e-ia": "Ver programas e IA",
  "/redes-e-suporte": "Ver redes e suporte",
  "/formacao": "Ver formação e mentoria",
  "/belessa": "Ver o Belessa",
};

export function AbasRamos({ ramos }: { ramos: Ramo[] }) {
  const [ativo, setAtivo] = useState(0);
  const { escolha } = useEscolha();
  const [escolhaVista, setEscolhaVista] = useState(escolha);
  if (escolha !== escolhaVista) {
    // A escolha do terminal muda o ramo mostrado (ajuste de estado durante o render, padrão do React).
    setEscolhaVista(escolha);
    const i = escolha ? ramos.findIndex((r) => r.id === ramoDaEscolha(escolha)) : -1;
    if (i >= 0) setAtivo(i);
  }
  const abas = useRef<(HTMLButtonElement | null)[]>([]);
  const ramo = ramos[ativo];

  function teclas(e: KeyboardEvent) {
    let novo: number;
    if (e.key === "ArrowRight") novo = (ativo + 1) % ramos.length;
    else if (e.key === "ArrowLeft") novo = (ativo - 1 + ramos.length) % ramos.length;
    else if (e.key === "Home") novo = 0;
    else if (e.key === "End") novo = ramos.length - 1;
    else return;
    e.preventDefault();
    setAtivo(novo);
    abas.current[novo]?.focus();
  }

  return (
    <div className="flex flex-col gap-0">
      <div role="tablist" aria-label="O teu ramo" className="flex flex-wrap gap-x-7 gap-y-1 border-b border-linha" onKeyDown={teclas}>
        {ramos.map((r, i) => (
          <button key={r.id} ref={(el) => { abas.current[i] = el; }} type="button" role="tab" id={`aba-${r.id}`} aria-selected={i === ativo} aria-controls="painel-ramo" tabIndex={i === ativo ? 0 : -1} className="aba" onClick={() => setAtivo(i)}>
            {r.nome}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="painel-ramo" aria-labelledby={`aba-${ramo.id}`} className="flex min-h-[38rem] flex-wrap sm:min-h-0">
        <div className="flex flex-[1_1_300px] flex-col gap-3 border border-linha p-6">
          <span className="font-mono text-[1rem] font-bold text-tinta">Hoje</span>
          {ramo.antes.map((t) => <p key={t} className="m-0 text-[1.0625rem]">{t}</p>)}
        </div>
        <div data-cor="verde" className="flex flex-[1_1_300px] flex-col gap-3 p-6">
          <span className="font-mono text-[1rem] font-bold text-tinta">Depois</span>
          {ramo.depois.map((t) => <p key={t} className="m-0 text-[1.0625rem]">{t}</p>)}
          <Link href={ramo.destino} className="ligacao-texto mt-2 inline-flex min-h-11 items-center">{NOMES_DESTINO[ramo.destino] ?? "Ver como se faz"}</Link>
        </div>
      </div>
    </div>
  );
}
