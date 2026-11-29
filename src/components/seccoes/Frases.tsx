import Link from "next/link";
import { FRASES } from "@/conteudo/frases";
import { Titulo } from "./Titulo";

export function Frases() {
  return (
    <section className="mx-auto flex max-w-[1120px] flex-wrap gap-x-12 gap-y-6 px-6 pb-24">
      <p className="m-0 flex-[1_1_200px] font-mono text-[0.9375rem] text-tinta-suave sm:max-w-[260px]"><span aria-hidden="true">{"// "}</span>{"frases que ouço a quem tem uma empresa pequena"}</p>
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
        <Titulo>O que me costumam dizer, e o que eu faço</Titulo>
        <div className="border-b border-linha">
          {FRASES.map((f) => (
            <Link key={f.diz} href={f.destino} className="flex flex-wrap gap-x-8 gap-y-2 border-t border-linha py-5 text-tinta-texto no-underline hover:text-tinta-texto">
              <span className="flex-[1_1_300px] text-[1.1875rem] leading-[1.5]">{f.diz}</span>
              <span className="flex-[1_1_300px] text-[1.0625rem] leading-[1.6] text-tinta-suave underline">{f.faz}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
