"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Slug } from "@/lib/escolha";

type Valor = { escolha: Slug | null; escolher: (s: Slug) => void };

const Contexto = createContext<Valor>({ escolha: null, escolher: () => {} });

/** Guarda só em memória, enquanto a página está aberta: nada fica no browser nem no servidor. */
export function EscolhaProvider({ children }: { children: ReactNode }) {
  const [escolha, escolher] = useState<Slug | null>(null);
  return <Contexto.Provider value={{ escolha, escolher }}>{children}</Contexto.Provider>;
}

export function useEscolha() {
  return useContext(Contexto);
}
