import { Titulo } from "./Titulo";

/** O percurso do Diogo, contado por ele (29/11/2026). Só idades que ele deu; nenhum ano inventado. */
const PERCURSO: [string, string][] = [
  ["10 anos", "mexi num computador pela primeira vez: MS\u2011DOS e Windows\u00a098"],
  ["curso", "Informática de Gestão"],
  ["16 anos", "comecei a estudar programação"],
  ["música", "guitarra, gravar, misturar e masterizar"],
  ["20 anos", "um drone e uma câmara fotográfica"],
  ["trabalho", "fábricas, gráficas e empresas de informática"],
  ["hoje", "HN Hit Nails: suporte informático e sistemas web"],
];

export function QuemSou() {
  return (
    <section className="mx-auto flex max-w-[1120px] flex-wrap items-start gap-x-14 gap-y-10 px-6 pb-24">
      <div data-cor="encarnado" className="w-full max-w-[300px] flex-[0_1_300px] p-3">
        {/* eslint-disable-next-line @next/next/no-img-element -- export estático, a imagem já vem otimizada */}
        <img loading="lazy" decoding="async" src="/diogo.jpg" alt="Diogo Monteiro" width={720} height={959} className="relative block h-auto w-full" />
      </div>
      <div className="flex min-w-0 max-w-[62ch] flex-[999_1_420px] flex-col gap-4">
        <Titulo>Quem sou</Titulo>
        <p className="m-0 text-[18px] leading-[1.6]">Comecei a mexer num computador aos 10 anos, com o MS-DOS e o Windows 98. Sempre adorei tecnologia e gadgets.</p>
        <p className="m-0 text-[18px] leading-[1.6]">Tirei o curso de Informática de Gestão. Aos 16 anos comecei a estudar programação. Aprendi a tocar guitarra e a gravar, misturar e masterizar músicas. Aos 20 comprei um drone e uma câmara fotográfica, que também adoro.</p>
        <p className="m-0 text-[18px] leading-[1.6]">Já trabalhei em fábricas, em gráficas e em empresas de informática. Recentemente entrei na HN Hit Nails para fazer suporte informático e desenvolver sistemas web; o Belessa é um deles. Tenho também a madein3d, de impressão 3D.</p>
        <p className="m-0 text-[18px] leading-[1.6]">Criei a DMCAD porque vejo pequenos negócios a perder horas com tarefas que um computador podia fazer por eles. Explico tudo sem palavras difíceis e não te vendo aquilo de que não precisas.</p>
        <div className="cartao mt-2 border border-linha p-5">
          <p className="m-0 mb-2 font-mono text-[15px] text-tinta-suave">{"// o meu percurso"}</p>
          <ol className="m-0 flex list-none flex-col gap-1.5 p-0 font-mono text-[15px] text-tinta">
            {PERCURSO.map(([quando, oque]) => (
              <li key={quando} data-percurso className="flex flex-wrap gap-x-3">
                <span className="w-[11ch] shrink-0 whitespace-nowrap font-bold">&gt; {quando}</span>
                <span className="min-w-0 flex-1">{oque}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="m-0 font-mono text-[22px] font-bold text-tinta">Diogo<span className="pisca text-cursor">_</span></p>
      </div>
    </section>
  );
}
