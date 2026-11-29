import { AbasRamos } from "@/components/interativos/AbasRamos";
import { RAMOS } from "@/conteudo/ramos";
import { Titulo } from "./Titulo";

export function ComoPodiaSer() {
  return (
    <section className="mx-auto flex max-w-[1120px] flex-wrap gap-x-12 gap-y-6 px-6 pb-24">
      <p className="m-0 flex-[1_1_200px] font-mono text-[0.9375rem] text-tinta-suave sm:max-w-[260px]"><span aria-hidden="true">{"// "}</span>{"ideias para começar a conversa, não casos de clientes"}</p>
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
        <Titulo>Como podia ser no teu negócio</Titulo>
        <AbasRamos ramos={RAMOS} />
      </div>
    </section>
  );
}
