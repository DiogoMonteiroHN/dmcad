import { pendente } from "@/lib/pendentes";
import { Titulo } from "./Titulo";

export function QuemSou() {
  return (
    <section className="mx-auto flex max-w-[1120px] flex-wrap items-start gap-x-14 gap-y-10 px-6 pb-24">
      <div data-cor="encarnado" className="flex aspect-[4/5] w-full max-w-[300px] flex-[0_1_300px] items-center justify-center p-6 text-center font-mono text-[14px] text-tinta-suave">
        {pendente("foto do Diogo")}
      </div>
      <div className="flex min-w-0 max-w-[62ch] flex-[999_1_420px] flex-col gap-4">
        <Titulo>Quem sou</Titulo>
        <p className="m-0 text-[18px] leading-[1.6]">Chamo-me Diogo Monteiro e sou programador em Glória do Ribatejo. Trabalho na HN Hit Nails, onde faço o Belessa, e tenho a madein3d, de impressão 3D.</p>
        <p className="m-0 text-[18px] leading-[1.6]">Criei a DMCAD porque vejo pequenos negócios a perder horas com tarefas que um computador podia fazer por eles. Explico tudo sem palavras difíceis e não te vendo o que não precisas.</p>
        <p className="m-0 font-mono text-[22px] font-bold text-tinta">Diogo<span className="pisca text-cursor">_</span></p>
      </div>
    </section>
  );
}
