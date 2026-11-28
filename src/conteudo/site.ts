import { pendente } from "@/lib/pendentes";

export const SITE_URL = "https://dmcad.pt";
export const CAL_URL = "https://cal.com/d/uTLBJxQWZo7dMsCJWyD6nq/30min";
export const EMAIL = pendente("email do site");
export const TELEFONE = pendente("telefone do site");
export const CODIGO_REVENDEDOR = pendente("código de revendedor da DMCAD no Belessa");

/** Quem presta e fatura os serviços (Belessa-v2/src/lib/textos-site.ts, IDENTIFICACAO). */
export const LUCKYTARGET = {
  nome: "Luckytarget, Lda.",
  morada: "Zona Industrial Parque do Alto, Av. Prof. Egas Moniz, Armazém n.º 1, Porto Alto, 2135-232 Samora Correia, Portugal",
  nif: "508 725 607",
} as const;

/** Ligação à HN: só estas duas (Diogo, 28/11/2026). Sem números, anos nem selos. */
export const HN = { loja: "https://www.hnhitnails.com", academy: "https://academy.hnhitnails.com" } as const;
export const BELESSA = { site: "https://www.belessa.pt", aderir: "https://www.belessa.pt/aderir" } as const;
export const MADEIN3D = "https://madein3d.pt";
export const LIVRO_DE_RECLAMACOES = "https://www.livroreclamacoes.pt";

/** Título da abertura: por decidir (spec §11.2); fica o atual. As chavetas marcam a palavra-chave. */
export const TITULO_ABERTURA = ["Menos papelada.", "Mais {negócio}."] as const;
export const TITULO_FECHO = "A tua empresa não cabe num {template}.";

export const APRESENTACAO =
  "Sou o Diogo Monteiro, programador em Glória do Ribatejo. Ajudo micro empresas a gastar menos tempo com papéis, computadores e tarefas que se repetem todos os dias.";
export const O_QUE_FACO =
  "Faço programas à medida, ponho a IA a preparar o trabalho repetido, e tu decides. Monto redes e dou formação. Trabalho por videochamada para todo o país e vou ao local nos distritos de Santarém e Lisboa.";
export const NOTA_MARCAR = "É por videochamada e não custa nada.";
