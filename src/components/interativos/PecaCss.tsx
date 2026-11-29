"use client";

import { useState, type CSSProperties } from "react";
import "./interativos.css";

const CAMADAS = Array.from({ length: 18 }, (_, i) => ({
  z: i * 9,
  r: i * 5,
  s: (1 - Math.abs(i - 8) * 0.025).toFixed(3),
  d: `${(i * 0.3).toFixed(2)}s`,
}));

export function PecaCss() {
  const [vez, setVez] = useState(0);
  return (
    <div className="flex flex-col items-center gap-3">
      <div key={vez} className={vez ? "palco a-imprimir" : "palco"} role="img" aria-label="Uma peça impressa em 3D, camada a camada">
        <div className="peca">
          <div className="base" />
          {CAMADAS.map((c) => (
            <div key={c.z} className="camada" style={{ transform: `translateZ(${c.z}px) rotateZ(${c.r}deg) scale(${c.s})`, "--d": c.d } as CSSProperties} />
          ))}
        </div>
      </div>
      <button type="button" className="botao-figura so-com-movimento" onClick={() => setVez(vez + 1)}>
        Imprimir a peça
      </button>
    </div>
  );
}
