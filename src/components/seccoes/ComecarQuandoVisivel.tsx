"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Acrescenta a classe «visivel» ao primeiro filho quando ele entra no ecrã (uma vez). */
export function ComecarQuandoVisivel({ children }: { children: ReactNode }) {
  const caixa = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const alvo = caixa.current?.firstElementChild;
    if (!alvo) return;
    if (typeof IntersectionObserver !== "function") {
      alvo.classList.add("visivel");
      return;
    }
    const obs = new IntersectionObserver((entradas) => {
      if (entradas.some((e) => e.isIntersecting)) {
        alvo.classList.add("visivel");
        obs.disconnect();
      }
    }, { threshold: 0.35 });
    obs.observe(alvo);
    return () => obs.disconnect();
  }, []);
  return <div ref={caixa}>{children}</div>;
}
