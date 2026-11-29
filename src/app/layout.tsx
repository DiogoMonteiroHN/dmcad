import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Courier_Prime } from "next/font/google";
import { SCRIPT_TEMA } from "@/lib/tema";
import { SITE_URL } from "@/conteudo/site";
import { openGraph } from "@/lib/partilha";
import { PassarUtm } from "@/components/estrutura/PassarUtm";
import { MiraCad } from "@/components/estrutura/MiraCad";
import { Estatisticas } from "@/components/estrutura/Estatisticas";
import { Cabecalho } from "@/components/estrutura/Cabecalho";
import { SaltarConteudo } from "@/components/estrutura/SaltarConteudo";
import { Rodape } from "@/components/estrutura/Rodape";
import "./globals.css";

const mono = Courier_Prime({ weight: ["400", "700"], subsets: ["latin"], variable: "--fonte-mono", display: "swap" });
const texto = Atkinson_Hyperlegible({ weight: ["400", "700"], subsets: ["latin"], variable: "--fonte-texto", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "DMCAD: programas à medida, IA, redes e formação para microempresas", template: "%s | DMCAD" },
  description: "Diogo Monteiro ajuda microempresas a gastar menos tempo com papéis, computadores e tarefas repetidas. No local nos distritos de Santarém e Lisboa; por videochamada para todo o país.",
  alternates: { canonical: "./" },
  openGraph: openGraph("/"),
};

export default function Raiz({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT" className={`${mono.variable} ${texto.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />
      </head>
      <body>
        <SaltarConteudo />
        <Cabecalho />
        {children}
        <Rodape />
        <PassarUtm />
        <MiraCad />
        <Estatisticas />
      </body>
    </html>
  );
}
