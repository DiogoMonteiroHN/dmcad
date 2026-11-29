import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página não encontrada", alternates: { canonical: null } };
import { BotaoMarcar } from "@/components/marca/BotaoMarcar";

export default function NaoEncontrada() {
  return (
    <main id="conteudo" className="mx-auto flex max-w-[760px] flex-col items-start gap-6 px-6 py-24">
      <p className="m-0 font-mono text-[0.9375rem] text-tinta-suave"><span aria-hidden="true">{"// "}</span>{"erro 404"}</p>
      <h1 className="m-0 font-mono text-[clamp(1.875rem,5vw,3rem)] font-bold text-tinta">Esta página não existe.</h1>
      <p className="m-0 text-[1.125rem] leading-[1.6]">O endereço pode estar mal escrito, ou a página mudou de sítio.</p>
      <div className="flex flex-wrap items-center gap-5">
        <Link href="/" className="inline-flex min-h-11 items-center font-mono text-[1.0625rem] font-bold">Ir para o início</Link>
        <BotaoMarcar />
      </div>
    </main>
  );
}
