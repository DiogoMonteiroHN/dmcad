import type { ReactNode } from "react";
import "./planta.css";

type Pos = { x?: number; y?: number; e?: number };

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

export function Router({ x = 90, y = 80, e = 1 }: Pos) {
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      <line {...T} x1={22} y1={30} x2={10} y2={0} />
      <line {...T} x1={118} y1={30} x2={130} y2={0} />
      <circle {...T} cx={10} cy={0} r={3} />
      <circle {...T} cx={130} cy={0} r={3} />
      <rect {...T} x={0} y={30} width={140} height={40} rx={6} />
      {[24, 38, 52].map((x) => <circle key={x} {...T} cx={x} cy={50} r={3} />)}
      {[82, 98, 114].map((x) => <rect key={x} {...T} x={x} y={46} width={11} height={9} />)}
    </g>
  );
}

export function Monitor({ x = 300, y = 0, e = 1 }: Pos) {
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      <rect {...T} x={0} y={0} width={150} height={78} rx={4} />
      <rect {...T} x={8} y={8} width={134} height={58} />
      <path {...T} d="M 66 78 L 60 94 L 90 94 L 84 78" />
      <line {...T} x1={45} y1={96} x2={105} y2={96} />
      <rect {...T} x={15} y={100} width={120} height={12} rx={2} />
      <line {...T} x1={25} y1={106} x2={125} y2={106} />
    </g>
  );
}

export function Impressora({ x = 300, y = 165, e = 1 }: Pos) {
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      <path {...T} d="M 35 25 L 45 0 L 105 0 L 115 25" />
      <rect {...T} x={0} y={25} width={150} height={50} rx={8} />
      <line {...T} x1={25} y1={45} x2={110} y2={45} />
      <circle {...T} cx={130} cy={40} r={4} />
      <path {...T} d="M 40 75 L 36 88 L 114 88 L 110 75" />
    </g>
  );
}

export function Terminal({ x = 585, y = 0, e = 1 }: Pos) {
  const teclas = [0, 1, 2].flatMap((c) => [0, 1, 2].map((l) => ({ x: 14 + c * 22, y: 56 + l * 16 })));
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      <rect {...T} x={25} y={0} width={40} height={18} rx={2} />
      <rect {...T} x={0} y={10} width={90} height={105} rx={10} />
      <rect {...T} x={10} y={22} width={70} height={26} rx={2} />
      {teclas.map((t) => <rect key={`${t.x}-${t.y}`} {...T} x={t.x} y={t.y} width={16} height={10} rx={2} />)}
    </g>
  );
}

export function TelemovelWifi({ x = 602, y = 160, e = 1 }: Pos) {
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      <path {...T} d="M 6 18 A 30 30 0 0 1 50 18" />
      <path {...T} d="M 14 24 A 19 19 0 0 1 42 24" />
      <circle {...T} cx={28} cy={30} r={3} />
      <rect {...T} x={0} y={40} width={56} height={92} rx={9} />
      <rect {...T} x={6} y={50} width={44} height={66} rx={2} />
      <circle {...T} cx={28} cy={124} r={4} />
    </g>
  );
}

export function Globo({ x = 880, y = 130, e = 1 }: Pos) {
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      <circle {...T} cx={0} cy={0} r={55} />
      <ellipse {...T} cx={0} cy={0} rx={22} ry={55} />
      <line {...T} x1={-55} y1={0} x2={55} y2={0} />
      <path {...T} d="M -45 -30 Q 0 -18 45 -30" />
      <path {...T} d="M -45 30 Q 0 18 45 30" />
    </g>
  );
}

export function DesenhoRede() {
  return (
    <Planta altura={330} rotulo="Planta da rede: o router liga o computador, a impressora, o terminal de pagamento, o Wi-Fi dos clientes e a internet">
      <line {...T} x1={0} y1={130} x2={90} y2={130} />
      <line {...T} x1={230} y1={130} x2={825} y2={130} />
      <line {...T} x1={375} y1={112} x2={375} y2={130} />
      <line {...T} x1={375} y1={130} x2={375} y2={165} />
      <line {...T} x1={630} y1={115} x2={630} y2={130} />
      <line {...T} x1={630} y1={130} x2={630} y2={160} />
      <Router />
      <Monitor />
      <Impressora />
      <Terminal />
      <TelemovelWifi />
      <Globo />
      <text x={160} y={175} textAnchor="middle">router</text>
      <text x={462} y={50}>computador</text>
      <text x={462} y={215}>impressora</text>
      <text x={690} y={62}>pagamentos</text>
      <text x={672} y={250}>Wi-Fi clientes</text>
      <text x={880} y={210} textAnchor="middle">internet</text>
      <circle className="caneta" cx={825} cy={130} r={5} />
      <Cota x1={90} x2={935} y={322} texto="a tua rede, montada no local, em Santarém e Lisboa" />
    </Planta>
  );
}

export function DesenhoPrograma() {
  const linhas = ["ficha de clientes", "marcações", "faturas"];
  return (
    <Planta altura={240} rotulo="Planta de um programa à medida: o mesmo programa com a ficha de clientes, as marcações e as faturas, no portátil e no telemóvel">
      <line {...T} x1={0} y1={110} x2={110} y2={110} />
      <rect {...T} x={110} y={10} width={500} height={185} rx={8} />
      <circle {...T} cx={360} cy={18} r={2} />
      <rect {...T} x={122} y={26} width={476} height={158} />
      <line {...T} x1={122} y1={52} x2={598} y2={52} />
      {[0, 1, 2].map((i) => <circle key={i} {...T} cx={136 + i * 12} cy={39} r={3} />)}
      <line {...T} x1={235} y1={52} x2={235} y2={184} />
      {[70, 92, 114].map((y) => <line key={y} {...T} x1={140} y1={y} x2={215} y2={y} />)}
      {linhas.map((l, i) => (
        <g key={l}>
          <rect {...T} x={255} y={70 + i * 36} width={320} height={26} rx={3} />
          <text x={268} y={88 + i * 36}>{l}</text>
        </g>
      ))}
      <path {...T} d="M 80 195 L 640 195 L 615 215 L 105 215 Z" />
      <line {...T} x1={320} y1={195} x2={400} y2={195} />
      <line {...T} x1={610} y1={110} x2={700} y2={110} />
      <rect {...T} x={700} y={35} width={100} height={175} rx={14} />
      <rect {...T} x={710} y={55} width={80} height={130} rx={3} />
      {[75, 100, 125].map((y) => <line key={y} {...T} x1={720} y1={y} x2={780} y2={y} />)}
      <line {...T} x1={735} y1={45} x2={765} y2={45} />
      <text x={820} y={115}>também no telemóvel</text>
      <circle className="caneta" cx={700} cy={110} r={5} />
    </Planta>
  );
}

export function DesenhoPeca() {
  const camadas = Array.from({ length: 10 }, (_, i) => ({ y: 168 - i * 7, recuo: Math.abs(i - 5) * 5 }));
  return (
    <Planta altura={240} rotulo="Planta de uma impressora 3D a imprimir uma peça camada a camada, com a bobina de filamento ao lado">
      <line {...T} x1={0} y1={205} x2={320} y2={205} />
      <line {...T} x1={320} y1={205} x2={700} y2={205} />
      <line {...T} x1={340} y1={205} x2={340} y2={25} />
      <line {...T} x1={680} y1={205} x2={680} y2={25} />
      <line {...T} x1={330} y1={25} x2={690} y2={25} />
      <line {...T} x1={340} y1={70} x2={680} y2={70} />
      <rect {...T} x={490} y={58} width={44} height={30} rx={3} />
      <path {...T} d="M 504 88 L 520 88 L 512 100 Z" />
      <rect {...T} x={380} y={175} width={260} height={10} />
      {camadas.map((c) => (
        <line key={c.y} {...T} x1={460 + c.recuo} y1={c.y} x2={564 - c.recuo} y2={c.y} />
      ))}
      <circle {...T} cx={790} cy={70} r={34} />
      <circle {...T} cx={790} cy={70} r={9} />
      <path {...T} d="M 764 90 Q 660 20 534 66" />
      <circle className="caneta" cx={512} cy={104} r={5} />
      <g className="cota">
        <line x1={600} y1={105} x2={600} y2={172} />
        <line x1={592} y1={105} x2={608} y2={105} />
        <line x1={592} y1={172} x2={608} y2={172} />
        <text x={614} y={144}>camada a camada</text>
      </g>
    </Planta>
  );
}

/** O fecho assina com o logótipo traçado e a cota da conversa. */
export function Assinatura() {
  return (
    <svg className="planta assinatura" viewBox="0 0 640 240" role="img" aria-label="O logótipo {dm}_ traçado, com a cota: conversa de 30 minutos" preserveAspectRatio="xMinYMid meet">
      <text className="traco-texto" x={0} y={150}>
        <tspan className="ch-t">{"{"}</tspan>dm<tspan className="ch-t">{"}"}</tspan><tspan className="cursor-t">_</tspan>
      </text>
      <g className="cota">
        <line x1={0} y1={222} x2={440} y2={222} />
        <line x1={0} y1={216} x2={0} y2={228} />
        <line x1={440} y1={216} x2={440} y2={228} />
        <text x={0} y={208}>conversa de 30 min</text>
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
