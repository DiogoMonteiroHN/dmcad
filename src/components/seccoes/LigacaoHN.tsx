import { HN } from "@/conteudo/site";

/** Nas páginas de departamento vai sem ligações, para não haver saídas a meio (spec §6.2). */
export function LigacaoHN({ comLigacoes = true }: { comLigacoes?: boolean }) {
  return (
    <p data-hn className="m-0 text-[16px] text-tinta-suave">
      {comLigacoes ? (
        <>A DMCAD faz parte do grupo HN Hit Nails, com a loja <a href={HN.loja}>Hit Nails</a> e a <a href={HN.academy}>HN Hit Nails Academy</a>.</>
      ) : (
        <>A DMCAD faz parte do grupo HN Hit Nails. Quem fatura é a Luckytarget, Lda., empresa do grupo.</>
      )}
    </p>
  );
}
