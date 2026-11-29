export function Titulo({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 id={id} className="m-0 font-mono text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold leading-[1.15] text-tinta">
        {children}
      </h2>
      <span className="cota-titulo" aria-hidden="true">
        <span className="cota-titulo-linha" />
      </span>
    </div>
  );
}
