import type { Pergunta } from "@/conteudo/perguntas";
import { Titulo } from "./Titulo";

export function Perguntas({ lista, titulo = "Perguntas que me fazem" }: { lista: Pergunta[]; titulo?: string }) {
  return (
    <section className="mx-auto flex max-w-[1120px] flex-col gap-6 px-6 pb-24">
      <Titulo>{titulo}</Titulo>
      <div className="border-b border-linha">
        {lista.map((q) => (
          <div key={q.p} className="flex flex-wrap gap-x-10 gap-y-2 border-t border-linha py-5">
            <h3 className="m-0 flex-[1_1_280px] font-mono text-[1.1875rem] font-bold leading-[1.4] text-tinta">{q.p}</h3>
            <p className="m-0 flex-[2_1_360px] text-[1.0625rem] leading-[1.6]">{q.r}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
