import { MADEIN3D } from "@/conteudo/site";

export type Frase = { diz: string; faz: string; destino: string };

/** Frases que ouço; não são citações de clientes, por isso vão sem aspas. */
export const FRASES: Frase[] = [
  { diz: "Passo as noites a copiar papéis para o Excel.", faz: "Um programa onde os dados entram uma vez e as contas se fazem sozinhas.", destino: "/programas-e-ia" },
  { diz: "As marcações estão no caderno, no telefone e no WhatsApp.", faz: "Marcações pela internet, numa agenda só, com lembrete ao cliente.", destino: "/programas-e-ia" },
  { diz: "Respondo aos mesmos emails todos os dias.", faz: "A IA lê, resume e prepara a resposta. Tu aprovas antes de sair.", destino: "/programas-e-ia" },
  { diz: "A internet do escritório cai e ninguém sabe porquê.", faz: "Nos distritos de Santarém e Lisboa, vou ao local e deixo a rede montada como deve ser.", destino: "/redes-e-suporte" },
  { diz: "Toda a gente fala de IA e eu não sei por onde começar.", faz: "Uma formação com exemplos do teu negócio, ao teu ritmo.", destino: "/formacao" },
  { diz: "Partiu-se uma peça e já ninguém a vende.", faz: "Desenho a peça e imprimo-a em 3D na madein3d, à parte da DMCAD.", destino: MADEIN3D },
];
