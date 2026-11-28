import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Courier_Prime } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SCRIPT_TEMA } from "@/lib/tema";
import { PassarUtm } from "@/components/estrutura/PassarUtm";
import { Cabecalho } from "@/components/estrutura/Cabecalho";
import { Rodape } from "@/components/estrutura/Rodape";
import "./globals.css";

const mono = Courier_Prime({ weight: ["400", "700"], subsets: ["latin"], variable: "--fonte-mono", display: "swap" });
const texto = Atkinson_Hyperlegible({ weight: ["400", "700"], subsets: ["latin"], variable: "--fonte-texto", display: "swap" });

export const metadata: Metadata = { title: "DMCAD" };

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
        <Analytics />
      </body>
    </html>
  );
}
