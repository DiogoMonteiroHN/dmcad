import Link from "next/link";
import { Logotipo } from "@/components/marca/Logotipo";
import { BotaoMarcar } from "@/components/marca/BotaoMarcar";
import { TrocaTema } from "@/components/estrutura/TrocaTema";
import { LigacaoMenu } from "@/components/estrutura/LigacaoMenu";

const MENU = [
  { href: "/programas-e-ia", nome: "Programas e IA" },
  { href: "/redes-e-suporte", nome: "Redes e suporte" },
  { href: "/formacao", nome: "Formação" },
  { href: "/belessa", nome: "Belessa" },
];

export function Cabecalho() {
  return (
    <header className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 py-5">
      <Link href="/" aria-label="DMCAD, início" className="flex flex-col no-underline">
        <span className="text-[26px] leading-none">
          <Logotipo />
        </span>
        <span className="mt-1 text-[13px] text-tinta-suave">do grupo HN Hit Nails</span>
      </Link>
      <div className="order-2 flex items-center gap-3 sm:order-3">
        <TrocaTema />
        <BotaoMarcar pequeno />
      </div>
      <nav aria-label="Serviços" className="order-3 flex w-full flex-wrap items-center gap-x-5 gap-y-1 sm:order-2 sm:w-auto">
        {MENU.map((m) => (
          <LigacaoMenu key={m.href} href={m.href}>
            {m.nome}
          </LigacaoMenu>
        ))}
      </nav>
    </header>
  );
}
