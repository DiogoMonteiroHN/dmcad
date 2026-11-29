"use client";

import { useEffect, useState } from "react";
import { CHAVE_TEMA, type Tema } from "@/lib/tema";

export function TrocaTema() {
  const [tema, setTema] = useState<Tema>("campino");

  useEffect(() => {
    // O script do <head> já escolheu o tema; aqui só se lê para o botão.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTema(document.documentElement.getAttribute("data-theme") === "ambar" ? "ambar" : "campino");
  }, []);

  function trocar() {
    const novo: Tema = tema === "ambar" ? "campino" : "ambar";
    document.documentElement.setAttribute("data-theme", novo);
    try {
      localStorage.setItem(CHAVE_TEMA, novo);
    } catch {}
    setTema(novo);
  }

  return (
    <button type="button" onClick={trocar} aria-label={tema === "ambar" ? "Mudar para ecrã claro" : "Mudar para ecrã escuro"} className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border border-linha px-2 font-mono text-[0.9375rem] text-tinta sm:px-3">
      <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" className="shrink-0"><circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M10 2 A8 8 0 0 1 10 18 Z" fill="currentColor" /></svg>
      <span className="hidden sm:inline">{tema === "ambar" ? "Ecrã claro" : "Ecrã escuro"}</span>
    </button>
  );
}
