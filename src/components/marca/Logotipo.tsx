export function Logotipo({ longo = true }: { longo?: boolean }) {
  return (
    <span className="font-mono font-bold text-tinta">
      <span className="ch">{"{"}</span>dm<span className="ch">{"}"}</span>
      <span aria-hidden="true" className="pisca text-cursor">_</span>
      {longo && <span className="ml-2 hidden font-normal min-[360px]:inline">dmcad</span>}
    </span>
  );
}
