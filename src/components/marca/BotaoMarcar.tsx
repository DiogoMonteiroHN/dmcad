import { CAL_URL } from "@/conteudo/site";

export function BotaoMarcar({ texto = "Marcar conversa", pequeno = false }: { texto?: string; pequeno?: boolean }) {
  return (
    <a data-marcar href={CAL_URL} className={pequeno ? "botao botao-pequeno" : "botao"}>
      {texto}
    </a>
  );
}
