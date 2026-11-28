export function Logotipo({ longo = true }: { longo?: boolean }) {
  return (
    <span className="font-mono font-bold text-tinta">
      <span className="ch">{"{"}</span>dm<span className="ch">{"}"}</span>
      <span className="pisca text-cursor">_</span>
      {longo && <span className="ml-2 font-normal">dmcad</span>}
    </span>
  );
}
