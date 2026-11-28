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
    <button type="button" onClick={trocar} className="min-h-11 whitespace-nowrap rounded-[4px] border border-linha px-3 font-mono text-[15px] text-tinta">
      <span className="sm:hidden">{tema === "ambar" ? "Claro" : "Escuro"}</span>
      <span className="hidden sm:inline">{tema === "ambar" ? "Ecrã claro" : "Ecrã escuro"}</span>
    </button>
  );
}
