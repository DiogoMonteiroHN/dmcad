import Link from "next/link";
import { Logotipo } from "@/components/marca/Logotipo";
import { EMAIL, HN, LIVRO_DE_RECLAMACOES, LUCKYTARGET, TELEFONE, BELESSA, MADEIN3D } from "@/conteudo/site";

export function Rodape() {
  return (
    <footer className="border-t border-linha">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-6 px-6 py-10 text-[0.9375rem] text-tinta-suave">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
          <span className="text-[1.375rem]">
            <Logotipo longo={false} />
          </span>
          <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center">{EMAIL}</a>
          <a href={`tel:${TELEFONE.replace(/\s/g, "")}`} className="inline-flex min-h-11 items-center">{TELEFONE}</a>
          <span>Glória do Ribatejo</span>
        </div>
        <p className="m-0 max-w-[70ch]">
          Os serviços são prestados e faturados pela {LUCKYTARGET.nome}, empresa do grupo HN Hit Nails. {LUCKYTARGET.morada}. NIF {LUCKYTARGET.nif}.
        </p>
        <p className="m-0 max-w-[70ch]">
          Litígios de consumo: podes recorrer ao <a href="https://www.cniacc.pt">CNIACC</a>, Centro Nacional de Informação e Arbitragem de Conflitos de Consumo, a entidade de resolução alternativa de litígios a que a Luckytarget está vinculada.
        </p>
        <nav aria-label="Ligações" className="flex flex-wrap gap-x-6 gap-y-1">
          <Link href="/privacidade" className="inline-flex min-h-11 items-center">Privacidade</Link>
          <a href={LIVRO_DE_RECLAMACOES} className="inline-flex min-h-11 items-center">Livro de Reclamações</a>
          <a href={HN.loja} className="inline-flex min-h-11 items-center">Hit Nails</a>
          <a href={HN.academy} className="inline-flex min-h-11 items-center">HN Hit Nails Academy</a>
          <a href={BELESSA.site} className="inline-flex min-h-11 items-center">Belessa</a>
          <a href={MADEIN3D} className="inline-flex min-h-11 items-center">madein3d</a>
        </nav>
      </div>
    </footer>
  );
}
