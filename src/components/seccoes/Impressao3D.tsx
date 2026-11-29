import { PecaCss } from "@/components/interativos/PecaCss";
import { MADEIN3D } from "@/conteudo/site";

/** O 3D fica numa linha com ligação à madein3d até haver /impressao-3d (spec §6). */
export function Impressao3D() {
  return (
    <section className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-x-12 gap-y-6 px-6 pb-24">
      <div className="flex min-w-0 max-w-[56ch] flex-[999_1_420px] flex-col gap-3">
        <h3 className="m-0 font-mono text-[1.5rem] font-bold text-tinta">E também imprimo peças em 3D, na madein3d</h3>
        <p className="m-0 text-[1.0625rem] leading-[1.6]">Uma peça partida que já não se fabrica, um suporte à medida ou o protótipo de um produto: desenho a peça no computador e a impressora constrói-a em plástico, camada a camada.</p>
        <p className="m-0">A impressão 3D faz-se na madein3d, à parte da DMCAD: vês e encomendas em <a href={MADEIN3D}>madein3d.pt</a>.</p>
      </div>
      <div className="flex min-w-0 flex-[1_1_280px] justify-center">
        <PecaCss />
      </div>
    </section>
  );
}
