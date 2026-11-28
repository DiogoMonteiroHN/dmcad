"use client";

import { useState } from "react";
import "./interativos.css";

const NOS = [
  { x: 160, y: 18, w: 100, nome: "internet" },
  { x: 14, y: 90, w: 112, nome: "computador" },
  { x: 294, y: 90, w: 112, nome: "impressora" },
  { x: 14, y: 230, w: 112, nome: "pagamentos" },
  { x: 294, y: 230, w: 112, nome: "Wi-Fi clientes" },
];
const ROUTER = { x: 210, y: 170 };

export function Rede() {
  const [aCircular, setACircular] = useState(false);
  return (
    <div className="cartao flex flex-col gap-3 border border-linha p-4">
      <svg className={aCircular ? "rede a-circular" : "rede"} viewBox="0 0 420 300" role="img" aria-label="Esquema de uma rede: o router no centro liga a internet, o computador, a impressora, os pagamentos e o Wi-Fi dos clientes" style={{ width: "100%", height: "auto" }}>
        {NOS.map((n) => (
          <line key={`f-${n.nome}`} className="fio" x1={ROUTER.x} y1={ROUTER.y} x2={n.x + n.w / 2} y2={n.y + 20} />
        ))}
        {NOS.map((n, i) => (
          <line key={`p-${n.nome}`} className="pacote" x1={i % 2 ? ROUTER.x : n.x + n.w / 2} y1={i % 2 ? ROUTER.y : n.y + 20} x2={i % 2 ? n.x + n.w / 2 : ROUTER.x} y2={i % 2 ? n.y + 20 : ROUTER.y} style={{ animationDelay: `${i * 0.45}s` }} />
        ))}
        {NOS.map((n) => (
          <g key={`n-${n.nome}`}>
            <rect className="no" x={n.x} y={n.y} width={n.w} height={40} />
            <text className="rotulo" x={n.x + n.w / 2} y={n.y + 26} textAnchor="middle">{n.nome}</text>
          </g>
        ))}
        <rect className="no" x={170} y={150} width={80} height={40} />
        <text className="rotulo" x={210} y={176} textAnchor="middle">router</text>
      </svg>
      <button type="button" className="botao-figura" aria-pressed={aCircular} onClick={() => setACircular(!aCircular)}>
        Ver os dados a circular
      </button>
    </div>
  );
}
