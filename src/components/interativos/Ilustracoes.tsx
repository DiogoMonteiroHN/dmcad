const AGENDA = [
  ["09:00", "Unhas, 45 min"],
  ["10:00", "Pestanas, 1 h"],
  ["11:00", "Corte, 30 min"],
  ["12:00", ""],
  ["14:00", "Limpeza de pele"],
];

/** Ilustração (não é uma captura): a agenda do dia no telemóvel e um lembrete por SMS. */
export function AgendaIlustracao() {
  return (
    <figure className="cartao m-0 flex w-full max-w-[18.5rem] flex-col items-center gap-2 p-4">
      <div className="flex w-full flex-col gap-2 rounded-[28px] border-2 border-tinta p-4" role="img" aria-label="Ilustração de uma agenda no telemóvel com as marcações do dia e um lembrete por SMS">
        <span className="font-mono text-[0.9375rem] font-bold text-tinta">Agenda de hoje</span>
        {AGENDA.map(([h, s]) => (
          <div key={h} className="flex min-h-10 gap-2 font-mono text-[0.875rem] text-tinta-suave">
            <span className="w-12 pt-1.5">{h}</span>
            <span className={s ? "min-w-0 flex-1 border border-tinta px-2 py-1.5 text-tinta" : "min-w-0 flex-1 border border-dashed border-linha"}>{s}</span>
          </div>
        ))}
        <div className="mt-2 border-2 border-tinta bg-fundo-elevado p-2.5 text-[0.875rem] leading-[1.4]"><strong>SMS:</strong> Lembrete da tua marcação de amanhã às 15h00.</div>
      </div>
      <figcaption className="font-mono text-[0.8125rem] text-tinta-suave"><span aria-hidden="true">{"// "}</span>{"ilustração"}</figcaption>
    </figure>
  );
}

const LICOES = ["a IA, sem mistério", "como pedir bem à IA", "responder a clientes", "o que nunca dar à IA"];

/** Exemplo de um programa de formação (ideia, não um curso já dado). */
export function ExemploCurso() {
  return (
    <figure className="cartao m-0 flex flex-col gap-2 border border-linha p-5">
      <div role="img" aria-label="Exemplo de um curso com quatro lições" className="flex flex-col gap-2">
        <span className="font-mono text-[0.875rem] text-tinta-suave"><span aria-hidden="true">{"// "}</span>{"exemplo: curso «IA no dia a dia»"}</span>
        {LICOES.map((l, i) => (
          <span key={l} className="flex items-baseline gap-2.5 font-mono text-[0.9375rem] text-tinta">
            <span>{`${i + 1}. ${l}`}</span>
            <span aria-hidden="true" className="min-w-4 flex-1 overflow-hidden whitespace-nowrap text-tinta-suave">{".".repeat(60)}</span>
          </span>
        ))}
      </div>
    </figure>
  );
}
