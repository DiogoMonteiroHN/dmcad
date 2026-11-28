import { Titulo } from "./Titulo";

export function QuemSou() {
  return (
    <section className="mx-auto flex max-w-[1120px] flex-wrap items-start gap-x-14 gap-y-10 px-6 pb-24">
      <div className="relative w-full max-w-[300px] flex-[0_1_300px]">
        <div data-cor="encarnado" aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3" />
        {/* eslint-disable-next-line @next/next/no-img-element -- export estático, a imagem já vem otimizada */}
        <img loading="lazy" decoding="async" src="/diogo.jpg" alt="Diogo Monteiro" width={720} height={959} className="relative block h-auto w-full" />
      </div>
      <div className="flex min-w-0 max-w-[62ch] flex-[999_1_420px] flex-col gap-4">
        <Titulo>Quem sou</Titulo>
        <p className="m-0 text-[18px] leading-[1.6]">Trabalho na HN Hit Nails, onde desenhei e programo o Belessa, e tenho a madein3d, de impressão 3D. Vivo e trabalho no Ribatejo, e vou ao local nos distritos de Santarém e Lisboa.</p>
        <p className="m-0 text-[18px] leading-[1.6]">Criei a DMCAD porque vejo pequenos negócios a perder horas com tarefas que um computador podia fazer por eles. Explico tudo sem palavras difíceis e não te vendo aquilo de que não precisas.</p>
        <p className="m-0 font-mono text-[22px] font-bold text-tinta">Diogo<span className="pisca text-cursor">_</span></p>
      </div>
    </section>
  );
}
