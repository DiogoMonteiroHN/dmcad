import { Fragment } from "react";

/** Escreve um texto pondo a palavra entre chavetas com a cor `chaveta` (regra da marca). */
export function ComChavetas({ texto }: { texto: string }) {
  const partes = texto.split(/(\{[^}]+\})/);
  return (
    <>
      {partes.map((p, i) =>
        p.startsWith("{") ? (
          <Fragment key={i}>
            <span className="ch" aria-hidden="true">{"{"}</span>
            {p.slice(1, -1)}
            <span className="ch" aria-hidden="true">{"}"}</span>
          </Fragment>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}
