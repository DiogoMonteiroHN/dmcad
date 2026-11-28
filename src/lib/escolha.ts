import type { Departamento } from "@/conteudo/departamentos";

export type Slug = Departamento["slug"];

/** As escolhas do terminal da abertura: a frase de quem visita e o departamento que lhe responde. */
export const ESCOLHAS: { slug: Slug; frase: string }[] = [
  { slug: "programas-e-ia", frase: "o meu problema é a papelada" },
  { slug: "redes-e-suporte", frase: "a rede está sempre a cair" },
  { slug: "formacao", frase: "quero aprender a usar IA" },
  { slug: "belessa", frase: "tenho um salão ou clínica" },
];

const RAMO: Record<Slug, string> = {
  "programas-e-ia": "escritorio",
  "redes-e-suporte": "cafe",
  formacao: "loja",
  belessa: "salao",
};

/** O ramo das abas «Como podia ser no teu negócio» que melhor mostra a escolha. */
export function ramoDaEscolha(slug: Slug): string {
  return RAMO[slug];
}
