"use client";

import { useEffect } from "react";
import { urlMarcacao } from "@/lib/cal";
import { CAL_URL } from "@/conteudo/site";

/** Se a pessoa veio de um anúncio (utm_*), os botões de marcar levam essa origem para o Cal.com. */
export function PassarUtm() {
  useEffect(() => {
    if (!location.search.includes("utm_")) return;
    const destino = urlMarcacao(CAL_URL, location.search);
    document.querySelectorAll<HTMLAnchorElement>("a[data-marcar]").forEach((a) => (a.href = destino));
  }, []);
  return null;
}
