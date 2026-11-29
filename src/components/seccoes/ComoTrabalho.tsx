import { Titulo } from "./Titulo";

const ETAPAS = [
  { n: "1. Conversa", t: "30 minutos por videochamada, sem custos. Contas-me como é um dia normal na empresa.", cor: "var(--tinta)" },
  { n: "2. Proposta", t: "Mando-te por escrito o que faria, em que ordem, quanto custa e quanto tempo leva.", cor: "var(--encarnado)" },
  { n: "3. Trabalho", t: "Faço, instalo ou configuro, e mostro-te cada passo antes de dar por terminado.", cor: "var(--verde-barrete)" },
  { n: "4. Entrega", t: "Ensino-te a ti e à equipa a usá-lo. Depois, se quiseres, ficas com uma mensalidade de apoio; se não, pagas o apoio à hora.", cor: "var(--ambar)" },
];

export function ComoTrabalho() {
  return (
    <section className="mx-auto flex max-w-[1120px] flex-col gap-8 px-6 py-24">
      <Titulo>Como trabalho</Titulo>
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-6 gap-y-8 p-0">
        {ETAPAS.map((e) => (
          <li key={e.n} className="flex flex-col gap-2 border-t-[3px] pt-5" style={{ borderTopColor: e.cor }}>
            <span className="font-mono text-[1.25rem] font-bold text-tinta">{e.n}</span>
            <span className="text-[1.0625rem] leading-[1.6]">{e.t}</span>
          </li>
        ))}
      </ol>
      <p className="m-0 max-w-[64ch] text-[1.0625rem] leading-[1.6] text-tinta-suave">Para a conversa basta trazeres uma ou duas tarefas que te tiram mais tempo, os programas que já usas e quantas pessoas trabalham contigo.</p>
    </section>
  );
}
