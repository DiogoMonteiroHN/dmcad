import Link from "next/link";
import { BotaoMarcar } from "@/components/marca/BotaoMarcar";
import { ComChavetas } from "@/components/marca/ComChavetas";
import { TITULO_FECHO } from "@/conteudo/site";
import { Assinatura } from "@/components/planta/Desenhos";

export function Fecho() {
  return (
    <section id="marcar" data-cor="encarnado">
      <div className="mx-auto flex max-w-[1120px] flex-col items-start gap-7 px-6 py-28">
        <h2 className="m-0 max-w-[18ch] font-mono text-[clamp(2.125rem,6vw,4.75rem)] font-bold leading-[1.05] text-tinta">
          <ComChavetas texto={TITULO_FECHO} />
        </h2>
        <p className="m-0 max-w-[52ch] text-[1.25rem] leading-[1.6]">Marca 30 minutos por videochamada. Contas-me o que te ocupa o dia e eu digo-te, com franqueza, se te posso ajudar.</p>
        <BotaoMarcar />
        <p className="m-0 text-[0.9375rem] text-tinta-suave">Escolhes a hora no Cal.com, numa página à parte. Vê como tratamos os teus dados na <Link href="/privacidade">política de privacidade</Link>.</p>
        <Assinatura />
      </div>
    </section>
  );
}
