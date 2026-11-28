"use client";

import { useState } from "react";
import { Globo, Impressora, Monitor, Router, Terminal, TelemovelWifi } from "@/components/planta/Desenhos";
import "./interativos.css";

/** Ligações do router (centro) a cada aparelho: [x1, y1, x2, y2], de ponta a ponta, sem atravessar os desenhos. */
const FIOS: [number, number, number, number][] = [
  [280, 195, 280, 108],
  [222, 205, 140, 132],
  [338, 205, 420, 128],
  [222, 238, 136, 282],
  [338, 238, 448, 272],
];

export function Rede() {
  const [aCircular, setACircular] = useState(false);
  return (
    <div className="cartao flex flex-col gap-3 border border-linha p-4">
      <svg className={aCircular ? "rede a-circular" : "rede"} viewBox="0 0 560 380" role="img" aria-label="Esquema de uma rede: o router no centro liga a internet, o computador, a impressora, o terminal de pagamento e o Wi-Fi dos clientes" style={{ width: "100%", height: "auto" }}>
        {FIOS.map(([x1, y1, x2, y2]) => <line key={`f${x1}${y2}`} className="ligacao" x1={x1} y1={y1} x2={x2} y2={y2} />)}
        {FIOS.map(([x1, y1, x2, y2], i) => (
          <line key={`p${x1}${y2}`} className="pacote" x1={i % 2 ? x1 : x2} y1={i % 2 ? y1 : y2} x2={i % 2 ? x2 : x1} y2={i % 2 ? y2 : y1} style={{ animationDelay: `${i * 0.45}s` }} />
        ))}
        <Globo x={280} y={58} e={0.85} />
        <Monitor x={30} y={30} e={0.75} />
        <Impressora x={410} y={52} e={0.8} />
        <Router x={210} y={168} />
        <Terminal x={70} y={262} e={0.72} />
        <TelemovelWifi x={452} y={232} e={0.72} />
        <text className="rotulo" x={350} y={62}>internet</text>
        <text className="rotulo" x={86} y={140} textAnchor="middle">computador</text>
        <text className="rotulo" x={470} y={142} textAnchor="middle">impressora</text>
        <text className="rotulo" x={280} y={262} textAnchor="middle">router</text>
        <text className="rotulo" x={102} y={372} textAnchor="middle">pagamentos</text>
        <text className="rotulo" x={472} y={372} textAnchor="middle">Wi-Fi clientes</text>
      </svg>
      <button type="button" className="botao-figura" aria-pressed={aCircular} onClick={() => setACircular(!aCircular)}>
        Ver os dados a circular
      </button>
    </div>
  );
}
