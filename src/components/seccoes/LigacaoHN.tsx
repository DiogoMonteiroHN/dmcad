import { HN } from "@/conteudo/site";

export function LigacaoHN() {
  return (
    <p data-hn className="m-0 text-[16px] text-tinta-suave">
      A DMCAD faz parte do grupo HN Hit Nails, com a loja <a href={HN.loja}>Hit Nails</a> e a <a href={HN.academy}>HN Hit Nails Academy</a>.
    </p>
  );
}
