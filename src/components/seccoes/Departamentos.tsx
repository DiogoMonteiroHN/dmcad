"use client";

import Link from "next/link";
import { DEPARTAMENTOS } from "@/conteudo/departamentos";
import { useEscolha } from "@/components/escolha/EscolhaProvider";
import { Titulo } from "./Titulo";

export function Departamentos() {
  const { escolha } = useEscolha();
  const lista = escolha ? [...DEPARTAMENTOS].sort((a, b) => Number(b.slug === escolha) - Number(a.slug === escolha)) : DEPARTAMENTOS;
  return (
    <section id="departamentos" className="mx-auto flex max-w-[1120px] scroll-mt-6 flex-col gap-8 px-6 pb-24">
      <Titulo>O que faço, e onde te posso ajudar</Titulo>
      <div className="flex flex-col">
        {lista.map((d) => (
          <Link key={d.slug} href={`/${d.slug}`} data-cor={d.cor} data-escolhido={d.slug === escolha || undefined} className="dep flex flex-col gap-2 px-6 py-7 no-underline hover:underline">
            {d.slug === escolha && <span className="font-mono text-[15px] text-tinta-suave">{"// para ti"}</span>}
            <h3 className="m-0 font-mono text-[clamp(22px,2.8vw,32px)] font-bold leading-[1.15] text-tinta">{d.titulo}</h3>
            <span className="max-w-[70ch] text-[17px] leading-[1.6] text-tinta-texto">{d.descricao}</span>
            <span className="font-mono text-[15px] font-bold text-tinta underline underline-offset-4">Ver o que faço nesta área</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
