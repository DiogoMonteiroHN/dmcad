import Link from "next/link";
import { Titulo } from "./Titulo";
import { AgendaIlustracao } from "@/components/interativos/Ilustracoes";

export function Belessa() {
  return (
    <section data-cor="azul">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-12 px-6 py-24">
        <div className="flex min-w-0 max-w-[60ch] flex-[999_1_480px] flex-col gap-5">
          <Titulo>Um trabalho meu: o Belessa</Titulo>
          <p className="m-0 text-[1.125rem] leading-[1.6]">Na HN Hit Nails faço o Belessa, um programa de gestão para salões, estúdios e clínicas. A agenda, a equipa, a caixa, as faturas e a loja ficam no mesmo sítio, e o cliente marca sozinho pela internet.</p>
          <p className="m-0 text-[1.125rem] leading-[1.6]">Desenhei e programo o Belessa desde o início, com a ajuda indispensável do Bruno Rosado e da Cila Santos.</p>
          <p className="m-0"><Link href="/belessa">Ver o Belessa para o teu salão ou clínica</Link></p>
        </div>
        <div className="flex min-w-0 flex-[1_1_280px] flex-wrap items-end justify-center gap-5">
          <AgendaIlustracao />
          <figure className="m-0 flex w-[240px] flex-col gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element -- export estático, imagem já otimizada */}
            <img loading="lazy" decoding="async" src="/belessa-agenda.jpg" alt="Captura do Belessa no telemóvel: a página da agenda, com a agenda, os pedidos de marcação e o horário" width={480} height={991} className="block h-auto w-full rounded-[28px] border-2 border-tinta" />
            <figcaption className="font-mono text-[0.8125rem] text-tinta-suave"><span aria-hidden="true">{"// "}</span>{"captura real, dados de exemplo"}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
