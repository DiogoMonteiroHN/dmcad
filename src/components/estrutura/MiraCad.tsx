"use client";

import { useEffect, useRef, useState } from "react";

export function coordenadas(x: number, y: number): string {
  const f = (n: number) => String(Math.max(0, Math.round(n))).padStart(4, "0");
  return `x ${f(x)}  y ${f(y)}`;
}

/** A mira só aparece sobre os desenhos (planta, rede, mesa, peça), para nunca tapar texto nem botões. */
export function sobreDesenho(el: Element | null): boolean {
  return !!el?.closest(".planta, .rede, .secretaria, .palco");
}

/** Mira de desenho técnico que acompanha o rato. Só com rato e sem movimento reduzido; não bloqueia cliques. */
export function MiraCad() {
  const [ativa, setAtiva] = useState(false);
  const mira = useRef<HTMLDivElement>(null);
  const texto = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ok = typeof matchMedia === "function" && matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Decide no browser, depois de montar (no servidor não há rato).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAtiva(ok);
  }, []);

  useEffect(() => {
    if (!ativa) return;
    let quadro = 0;
    let x = 0;
    let y = 0;
    const desenhar = () => {
      quadro = 0;
      if (mira.current) mira.current.style.transform = `translate(${x}px, ${y}px)`;
      if (texto.current) texto.current.textContent = coordenadas(x + scrollX, y + scrollY);
    };
    const mover = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (mira.current) mira.current.style.opacity = sobreDesenho(e.target as Element) ? "1" : "0";
      if (!quadro) quadro = requestAnimationFrame(desenhar);
    };
    const sair = () => {
      if (mira.current) mira.current.style.opacity = "0";
    };
    window.addEventListener("pointermove", mover, { passive: true });
    document.documentElement.addEventListener("pointerleave", sair);
    return () => {
      window.removeEventListener("pointermove", mover);
      document.documentElement.removeEventListener("pointerleave", sair);
      cancelAnimationFrame(quadro);
    };
  }, [ativa]);

  if (!ativa) return null;
  return (
    <div ref={mira} className="mira" aria-hidden="true">
      <span className="mira-h" />
      <span className="mira-v" />
      <span ref={texto} className="mira-texto" />
    </div>
  );
}
