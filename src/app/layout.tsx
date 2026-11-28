import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Courier_Prime } from "next/font/google";
import { SCRIPT_TEMA } from "@/lib/tema";
import { SITE_URL } from "@/conteudo/site";
import { PassarUtm } from "@/components/estrutura/PassarUtm";
import { MiraCad } from "@/components/estrutura/MiraCad";
import { Estatisticas } from "@/components/estrutura/Estatisticas";
import { Cabecalho } from "@/components/estrutura/Cabecalho";
import { Rodape } from "@/components/estrutura/Rodape";
import "./globals.css";

const mono = Courier_Prime({ weight: ["400", "700"], subsets: ["latin"], variable: "--fonte-mono", display: "swap" });
const texto = Atkinson_Hyperlegible({ weight: ["400", "700"], subsets: ["latin"], variable: "--fonte-texto", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "DMCAD: programas à medida, IA, redes e formação para microempresas", template: "%s | DMCAD" },
  description: "Diogo Monteiro ajuda microempresas a gastar menos tempo com papéis, computadores e tarefas repetidas. No local nos distritos de Santarém e Lisboa; por videochamada para todo o país.",
  alternates: { canonical: "./" },
  openGraph: { type: "website", locale: "pt_PT", siteName: "DMCAD", images: [{ url: "/partilha.png", width: 1200, height: 630 }] },
};

export default function Raiz({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT" className={`${mono.variable} ${texto.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_TEMA }} />
      </head>
      <body>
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
