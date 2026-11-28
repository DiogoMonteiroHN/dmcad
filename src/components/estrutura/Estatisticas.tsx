"use client";

import { Analytics } from "@vercel/analytics/next";
import { semParametros } from "@/lib/estatisticas";

/** Vercel Web Analytics, sem cookies, e sem os parâmetros do endereço. */
export function Estatisticas() {
  return <Analytics beforeSend={(e) => ({ ...e, url: semParametros(e.url) })} />;
}
