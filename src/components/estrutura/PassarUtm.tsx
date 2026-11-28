"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { lembrarUtm, urlMarcacao } from "@/lib/cal";
import { CAL_URL } from "@/conteudo/site";

/** Se a pessoa veio de um anúncio (utm_*), os botões de marcar levam essa origem para o Cal.com, em todas as páginas. */
export function PassarUtm() {
  const caminho = usePathname();
  useEffect(() => {
    const utm = lembrarUtm(location.search);
    if (!utm) return;
    const destino = urlMarcacao(CAL_URL, utm);
    document.querySelectorAll<HTMLAnchorElement>("a[data-marcar]").forEach((a) => (a.href = destino));
  }, [caminho]);
  return null;
}
