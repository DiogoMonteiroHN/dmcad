export function Titulo({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="m-0 font-mono text-[clamp(28px,3.4vw,40px)] font-bold leading-[1.15] text-tinta">
      {children}
    </h2>
  );
}
