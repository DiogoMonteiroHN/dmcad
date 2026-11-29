"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Ligação do menu que marca a página onde se está (aria-current e sublinhado). */
export function LigacaoMenu({ href, children }: { href: string; children: React.ReactNode }) {
  const atual = usePathname() === href;
  return (
    <Link href={href} aria-current={atual ? "page" : undefined} className={`inline-flex min-h-11 items-center text-[1rem] ${atual ? "font-bold underline underline-offset-4" : ""}`}>
      {children}
    </Link>
  );
}
