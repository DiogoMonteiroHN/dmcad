import Link from "next/link";
import { pendente } from "@/lib/pendentes";
import { Titulo } from "./Titulo";
import { AgendaIlustracao } from "@/components/interativos/Ilustracoes";

export function Belessa() {
  return (
    <section data-cor="azul">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-12 px-6 py-24">
        <div className="flex min-w-0 max-w-[60ch] flex-[999_1_480px] flex-col gap-5">
          <Titulo>Um trabalho que fiz: o Belessa</Titulo>
          <p className="m-0 text-[18px] leading-[1.6]">Na HN Hit Nails faço o Belessa, um programa de gestão para salões, estúdios e clínicas. A agenda, a equipa, a caixa, as faturas e a loja ficam no mesmo sítio, e o cliente marca sozinho pela internet.</p>
          <p className="m-0 text-[18px] leading-[1.6]">Desenhei e programo o Belessa desde o início, com a ajuda indispensável do Bruno Rosado e da Cila Santos.</p>
          <p className="m-0"><Link href="/belessa">Ver o Belessa para o teu salão ou clínica</Link></p>
        </div>
        <div className="flex flex-[1_1_280px] flex-wrap items-end justify-center gap-5">
          <AgendaIlustracao />
          <p className="m-0 w-[200px] font-mono text-[13px]">{pendente("captura real do Belessa, conta qa@hncare.pt")}</p>
        </div>
      </div>
    </section>
  );
}
