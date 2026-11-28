import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "DMCAD" };

export default function Raiz({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT">
      <body>{children}</body>
    </html>
  );
}
