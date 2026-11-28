import type { ReactNode } from "react";
import "./planta.css";

/** Um traço que se desenha com o scroll (pathLength 1 para o tracejado ir de 1 a 0). */
const T = { className: "traco", pathLength: 1 } as const;

function Planta({ rotulo, altura = 220, children }: { rotulo: string; altura?: number; children: ReactNode }) {
  return (
    <svg className="planta" viewBox={`0 0 1000 ${altura}`} role="img" aria-label={rotulo} preserveAspectRatio="xMinYMid meet">
      {children}
    </svg>
  );
}

function Cota({ x1, x2, y, texto }: { x1: number; x2: number; y: number; texto: string }) {
  return (
    <g className="cota">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1} y1={y - 6} x2={x1} y2={y + 6} />
      <line x1={x2} y1={y - 6} x2={x2} y2={y + 6} />
      <text x={(x1 + x2) / 2} y={y - 12} textAnchor="middle">{texto}</text>
    </g>
  );
}

export function DesenhoRede() {
  const aparelhos = [
    { x: 300, y: 20, nome: "computador" },
    { x: 300, y: 150, nome: "impressora" },
    { x: 560, y: 20, nome: "pagamentos" },
    { x: 560, y: 150, nome: "Wi-Fi clientes" },
  ];
  return (
    <Planta altura={250} rotulo="Planta da rede: o router liga o computador, a impressora, os pagamentos, o Wi-Fi dos clientes e a internet">
      <line {...T} x1={0} y1={110} x2={120} y2={110} />
      <rect {...T} x={120} y={85} width={110} height={50} />
      <line {...T} x1={230} y1={110} x2={820} y2={110} />
      {aparelhos.map((a) => (
        <g key={a.nome}>
          <line {...T} x1={a.x + 75} y1={a.y < 100 ? 65 : 110} x2={a.x + 75} y2={a.y < 100 ? 110 : 150} />
          <rect {...T} x={a.x} y={a.y} width={150} height={45} />
          <text x={a.x + 75} y={a.y + 28} textAnchor="middle">{a.nome}</text>
        </g>
      ))}
      <rect {...T} x={820} y={85} width={150} height={50} />
      <text x={175} y={115} textAnchor="middle">router</text>
      <text x={895} y={115} textAnchor="middle">internet</text>
      <circle className="caneta" cx={820} cy={110} r={5} />
      <Cota x1={120} x2={970} y={236} texto="a tua rede, montada no local" />
    </Planta>
  );
}

export function DesenhoPrograma() {
  const linhas = ["ficha de clientes", "marcações", "faturas"];
  return (
    <Planta rotulo="Planta de um programa à medida: o mesmo ecrã com a ficha de clientes, as marcações e as faturas, no computador e no telemóvel">
      <line {...T} x1={0} y1={110} x2={100} y2={110} />
      <rect {...T} x={100} y={15} width={520} height={190} />
      <line {...T} x1={100} y1={50} x2={620} y2={50} />
      <line {...T} x1={230} y1={50} x2={230} y2={205} />
      {linhas.map((l, i) => (
        <g key={l}>
          <rect {...T} x={260} y={72 + i * 42} width={330} height={30} />
          <text x={275} y={92 + i * 42}>{l}</text>
        </g>
      ))}
      <line {...T} x1={620} y1={110} x2={700} y2={110} />
      <rect {...T} x={700} y={30} width={110} height={170} rx={14} />
      <line {...T} x1={720} y1={60} x2={790} y2={60} />
      <line {...T} x1={720} y1={85} x2={790} y2={85} />
      <line {...T} x1={720} y1={110} x2={790} y2={110} />
      <text x={830} y={115}>também no telemóvel</text>
      <circle className="caneta" cx={700} cy={110} r={5} />
    </Planta>
  );
}

export function DesenhoPeca() {
  const camadas = Array.from({ length: 12 }, (_, i) => ({ y: 182 - i * 11, recuo: Math.abs(i - 6) * 6 }));
  return (
    <Planta rotulo="Planta de uma peça impressa em 3D, desenhada camada a camada sobre a base da impressora">
      <line {...T} x1={0} y1={196} x2={300} y2={196} />
      <rect {...T} x={300} y={190} width={400} height={12} />
      {camadas.map((c) => (
        <line key={c.y} {...T} x1={380 + c.recuo} y1={c.y} x2={620 - c.recuo} y2={c.y} />
      ))}
      <path {...T} d="M 488 20 L 512 20 L 506 44 L 494 44 Z" />
      <line {...T} x1={500} y1={44} x2={500} y2={56} />
      <circle className="caneta" cx={500} cy={60} r={5} />
      <g className="cota">
        <line x1={720} y1={60} x2={720} y2={190} />
        <line x1={712} y1={60} x2={728} y2={60} />
        <line x1={712} y1={190} x2={728} y2={190} />
        <text x={740} y={130}>camada a camada</text>
      </g>
    </Planta>
  );
}

/** O fecho assina com o logótipo traçado e a cota da conversa. */
export function Assinatura() {
  return (
    <svg className="planta assinatura" viewBox="0 0 640 240" role="img" aria-label="O logótipo {dm}_ desenhado à mão, com a cota: conversa de 30 minutos" preserveAspectRatio="xMinYMid meet">
      <text className="traco-texto" x={0} y={150}>
        <tspan className="ch-t">{"{"}</tspan>dm<tspan className="ch-t">{"}"}</tspan><tspan className="cursor-t">_</tspan>
      </text>
      <g className="cota">
        <line x1={0} y1={222} x2={440} y2={222} />
        <line x1={0} y1={216} x2={0} y2={228} />
        <line x1={440} y1={216} x2={440} y2={228} />
        <text x={455} y={228}>conversa de 30 min</text>
      </g>
    </svg>
  );
}

/** A linha contínua da margem esquerda, que liga os desenhos. */
export function Fio() {
  return (
    <>
      <div aria-hidden="true" className="fio" />
      <div aria-hidden="true" className="fio-coluna">
        <div className="fio-caneta" />
      </div>
    </>
  );
}
