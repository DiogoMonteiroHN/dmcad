import { BotaoMarcar } from "@/components/marca/BotaoMarcar";
import { PassosIA } from "@/components/interativos/PassosIA";
import { Rede } from "@/components/interativos/Rede";
import { AgendaIlustracao, ExemploCurso } from "@/components/interativos/Ilustracoes";
import { Perguntas } from "@/components/seccoes/Perguntas";
import { Fecho } from "@/components/seccoes/Fecho";
import { LigacaoHN } from "@/components/seccoes/LigacaoHN";
import type { Departamento } from "@/conteudo/departamentos";
import { BELESSA, CODIGO_REVENDEDOR, NOTA_MARCAR } from "@/conteudo/site";

function Figura({ slug }: { slug: Departamento["slug"] }) {
  if (slug === "programas-e-ia") return <PassosIA />;
  if (slug === "redes-e-suporte") return <Rede />;
  if (slug === "formacao") return <ExemploCurso />;
  return <AgendaIlustracao />;
}

export function PaginaDepartamento({ d }: { d: Departamento }) {
  const belessa = d.slug === "belessa";
  return (
    <main id="conteudo">
      <section data-cor={d.cor}>
        <div className="mx-auto flex max-w-[1120px] flex-col items-start gap-6 px-6 py-16 sm:py-20">
          <h1 className="m-0 max-w-[22ch] font-mono text-[clamp(1.875rem,5vw,3.75rem)] font-bold leading-[1.08] text-tinta">{d.titulo}</h1>
          <p className="m-0 max-w-[60ch] text-[1.1875rem] leading-[1.6]">{d.descricao}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <BotaoMarcar texto={belessa ? "Marcar conversa para começar" : "Marcar conversa de 30 minutos"} />
            {belessa ? (
              <a href={`${BELESSA.aderir}?convite=${CODIGO_REVENDEDOR}`} className="inline-flex min-h-11 items-center font-mono text-[1.0625rem] font-bold">
                Aderir sozinho no Belessa
              </a>
            ) : null}
            {belessa ? (
              <span className="w-full text-[0.9375rem] text-tinta-suave">A conversa não custa nada. O preço da ajuda a começar vem na proposta. O link de adesão leva o código da DMCAD, para a HN saber que vieste por aqui.</span>
            ) : (
              <span className="text-[0.9375rem] text-tinta-suave">{NOTA_MARCAR}</span>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1120px] flex-wrap gap-x-12 gap-y-8 px-6 py-16">
        <div className="flex flex-[1_1_220px] flex-col gap-3 sm:max-w-[300px]">
          <h2 className="m-0 font-mono text-[0.9375rem] font-normal text-tinta-suave">Em palavras simples</h2>
          {d.palavrasSimples.map((t) => (
            <p key={t} className="m-0 text-[1rem] leading-[1.6]">{t}</p>
          ))}
          {d.nota && <p className="m-0 font-mono text-[0.9375rem] text-tinta-suave"><span aria-hidden="true">{"// "}</span>{d.nota}</p>}
        </div>
        <div className="flex min-w-0 flex-[999_1_560px] flex-wrap items-start gap-8">
          <div className="flex min-w-0 flex-[1_1_320px] flex-col">
            <h2 className="m-0 mb-3 font-mono text-[1.5rem] font-bold text-tinta">{belessa ? "O que o Belessa faz, e como te ajudo" : "O que posso fazer por ti"}</h2>
            {d.itens.map((i) => (
              <div key={i.texto} className="flex flex-wrap items-baseline gap-x-2.5 border-b border-dashed border-linha py-2.5 text-[1.0625rem] leading-[1.6]">
                <span>{i.texto}</span>
                {i.onde && (
                  <>
                    <span aria-hidden="true" className="min-w-4 flex-1 overflow-hidden whitespace-nowrap font-mono text-tinta-suave">{".".repeat(60)}</span>
                    <span className="font-mono text-[0.9375rem] font-bold text-tinta sm:whitespace-nowrap">{i.onde}</span>
                  </>
                )}
              </div>
            ))}
            <div className="mt-6">
              <BotaoMarcar />
            </div>
          </div>
          <div data-figura className="min-w-0 flex-[1_1_340px]">
            <Figura slug={d.slug} />
          </div>
        </div>
      </section>

      <Perguntas lista={d.perguntas} titulo="Perguntas sobre isto" />
      <div className="mx-auto max-w-[1120px] px-6 pb-12">
        <LigacaoHN comLigacoes={false} />
      </div>
      <Fecho />
    </main>
  );
}
