import type { CSSProperties } from "react";
import { BotaoMarcar } from "@/components/marca/BotaoMarcar";
import { ComChavetas } from "@/components/marca/ComChavetas";
import { APRESENTACAO, NOTA_MARCAR, O_QUE_FACO, TITULO_ABERTURA } from "@/conteudo/site";
import { TerminalEscolha } from "@/components/escolha/TerminalEscolha";
import "./abertura.css";

export function Abertura() {
  return (
    <section className="mx-auto flex max-w-[1120px] flex-col gap-6 px-6 pb-10 pt-12 sm:pt-16">
      <h1 className="titulo-abertura">
        {TITULO_ABERTURA.map((l) => (
          <span key={l} className="linha" style={{ "--n": l.length } as CSSProperties}>
            <ComChavetas texto={l} />
          </span>
        ))}
      </h1>
      <p className="m-0 max-w-[60ch] text-[1.1875rem] leading-[1.55] sm:text-[1.3125rem]">{APRESENTACAO}</p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <BotaoMarcar texto="Marcar conversa de 30 minutos" />
        <p className="m-0 text-[0.9375rem] text-tinta-suave">{NOTA_MARCAR}</p>
      </div>
      <p className="m-0 max-w-[62ch] text-[1.0625rem] leading-[1.6] text-tinta-suave">{O_QUE_FACO}</p>
      <TerminalEscolha />
    </section>
  );
}
