import { pendente } from "@/lib/pendentes";

export type Pergunta = { p: string; r: string };

export const PERGUNTAS: Pergunta[] = [
  { p: "Não percebo nada de informática. Isto é para mim?", r: "É. Explico sem palavras técnicas e só avançamos quando perceberes o que vais receber." },
  { p: "Quanto custa?", r: "Depende do trabalho. A conversa não custa nada e, depois dela, recebes a proposta com o preço antes de eu começar." },
  { p: "Vens ao local?", r: "Sim, nos distritos de Santarém e Lisboa. O resto faz-se por videochamada, para todo o país." },
  { p: "Em quanto tempo me respondes?", r: pendente("tempo de resposta") },
  { p: "Tenho de deixar os programas que já uso?", r: "Nem sempre. Muitas vezes o melhor é ligar o que já tens." },
  { p: "A IA vai substituir alguém da equipa?", r: "Não. Tira-lhes o trabalho repetido, para terem tempo para os clientes. As decisões continuam a ser vossas." },
  { p: "Onde ficam os dados da minha empresa?", r: pendente("onde ficam guardados e que cópias de segurança se fazem") },
  { p: "E se alguma coisa falhar depois?", r: "Podes ficar com uma mensalidade de apoio, se quiseres. Sem ela, o apoio paga-se à hora. Na proposta fica escrito o que cada opção inclui." },
  { p: "Quem me passa a fatura?", r: "A Luckytarget, Lda., empresa do grupo HN Hit Nails." },
];
