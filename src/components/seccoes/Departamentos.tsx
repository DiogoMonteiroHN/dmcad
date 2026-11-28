import Link from "next/link";
import { DEPARTAMENTOS } from "@/conteudo/departamentos";
import { Titulo } from "./Titulo";

export function Departamentos() {
  return (
    <section className="mx-auto flex max-w-[1120px] flex-col gap-8 px-6 pb-24">
      <Titulo>O que faço, e onde te posso ajudar</Titulo>
      <div className="flex flex-col">
        {DEPARTAMENTOS.map((d) => (
          <Link key={d.slug} href={`/${d.slug}`} data-cor={d.cor} className="flex flex-col gap-2 px-6 py-7 no-underline hover:underline">
            <h3 className="m-0 font-mono text-[clamp(22px,2.8vw,32px)] font-bold leading-[1.15] text-tinta">{d.titulo}</h3>
            <span className="max-w-[70ch] text-[17px] leading-[1.6] text-tinta-texto">{d.descricao}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
