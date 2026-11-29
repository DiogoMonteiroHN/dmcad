import Link from "next/link";
import { Logotipo } from "@/components/marca/Logotipo";
import { BotaoMarcar } from "@/components/marca/BotaoMarcar";
import { TrocaTema } from "@/components/estrutura/TrocaTema";
import { LigacaoMenu } from "@/components/estrutura/LigacaoMenu";

const MENU = [
  { href: "/programas-e-ia", nome: "Programas e IA", curto: "Programas" },
  { href: "/redes-e-suporte", nome: "Redes e suporte", curto: "Redes" },
  { href: "/formacao", nome: "Formação", curto: "Formação" },
  { href: "/belessa", nome: "Belessa", curto: "Belessa" },
];

export function Cabecalho() {
  return (
    <header className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-3 sm:gap-x-6 gap-y-1 px-4 pb-1 pt-3 sm:px-6 sm:py-5">
      <Link href="/" aria-label="DMCAD do grupo HN Hit Nails, início" className="flex flex-col no-underline">
        <span className="text-[1.375rem] leading-none sm:text-[1.625rem]">
          <Logotipo />
        </span>
        <span className="mt-1 text-[0.75rem] text-tinta-suave sm:text-[0.8125rem]">do grupo HN Hit Nails</span>
      </Link>
      <div className="order-2 sm:order-3">
        <BotaoMarcar pequeno />
      </div>
      {/* No telemóvel, o menu e o tema ficam numa só linha que desliza para o lado (só esta linha, não a página). */}
      <div className="order-3 -mx-4 flex w-[calc(100%+2rem)] items-center gap-x-2 overflow-x-auto whitespace-nowrap px-4 sm:order-2 sm:mx-0 sm:w-auto sm:overflow-visible sm:px-0">
        <nav aria-label="Serviços" className="flex items-center gap-x-2.5 sm:gap-x-5">
          {MENU.map((m) => (
            <LigacaoMenu key={m.href} href={m.href}>
              <span className="sm:hidden">{m.curto}</span>
              <span className="hidden sm:inline">{m.nome}</span>
            </LigacaoMenu>
          ))}
        </nav>
        <TrocaTema />
      </div>
    </header>
  );
}
