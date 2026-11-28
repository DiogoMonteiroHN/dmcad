import Link from "next/link";
import { pendente } from "@/lib/pendentes";
import { Titulo } from "./Titulo";

const AGENDA = [
  ["09:00", "Unhas, 45 min"],
  ["10:00", "Pestanas, 1 h"],
  ["11:00", "Corte, 30 min"],
  ["12:00", ""],
  ["14:00", "Limpeza de pele"],
];

export function Belessa() {
  return (
    <section data-cor="azul">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-12 px-6 py-24">
        <div className="flex min-w-0 max-w-[60ch] flex-[999_1_480px] flex-col gap-5">
          <Titulo>Um trabalho que fiz: o Belessa</Titulo>
          <p className="m-0 text-[18px] leading-[1.6]">Na HN Hit Nails faço o Belessa, um programa de gestão para salões, estúdios e clínicas. A agenda, a equipa, a caixa, as faturas e a loja ficam no mesmo sítio, e o cliente marca sozinho pela internet.</p>
          <p className="m-0 text-[18px] leading-[1.6]">{pendente("papel do Diogo no Belessa, numa frase")}</p>
          <p className="m-0"><Link href="/belessa">Ver o Belessa para o teu salão ou clínica</Link></p>
        </div>
        <div className="flex flex-[1_1_280px] flex-wrap items-end justify-center gap-5">
          <figure className="cartao m-0 flex flex-col items-center gap-2 p-4">
            <div className="flex w-[240px] flex-col gap-2 rounded-[28px] border-2 border-tinta p-4" role="img" aria-label="Ilustração de uma agenda no telemóvel com as marcações do dia e um lembrete por SMS">
              <span className="font-mono text-[14px] font-bold text-tinta">Agenda de hoje</span>
              {AGENDA.map(([h, s]) => (
                <div key={h} className="flex min-h-9 gap-2 font-mono text-[12px] text-tinta-suave">
                  <span className="w-10 pt-1.5">{h}</span>
                  <span className={s ? "flex-1 border border-tinta px-2 py-1.5 text-tinta" : "flex-1 border border-dashed border-linha"}>{s}</span>
                </div>
              ))}
              <div className="mt-2 border-2 border-tinta bg-fundo-elevado p-2.5 text-[13px] leading-[1.4]"><strong>SMS:</strong> Lembrete da tua marcação de amanhã às 15h00.</div>
            </div>
            <figcaption className="font-mono text-[13px] text-tinta-suave">{"// ilustração"}</figcaption>
          </figure>
          <p className="m-0 w-[200px] font-mono text-[13px]">{pendente("captura real do Belessa, conta qa@hncare.pt")}</p>
        </div>
      </div>
    </section>
  );
}
