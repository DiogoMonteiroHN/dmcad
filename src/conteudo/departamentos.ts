import type { Pergunta } from "@/conteudo/perguntas";

export type Cor = "encarnado" | "azul" | "verde" | "ambar";
export type Onde = "no local" | "à distância" | "no local e à distância";
export type Departamento = {
  slug: "programas-e-ia" | "redes-e-suporte" | "formacao" | "belessa";
  titulo: string;
  descricao: string;
  cor: Cor;
  palavrasSimples: string[];
  itens: { texto: string; onde?: Onde }[];
  nota?: string;
  perguntas: Pergunta[];
};

export const DEPARTAMENTOS: Departamento[] = [
  {
    slug: "programas-e-ia",
    titulo: "Programas à medida e inteligência artificial",
    descricao: "Programas feitos para a tua empresa e IA que prepara o trabalho repetido, para tu decidires. Por videochamada, para todo o país.",
    cor: "encarnado",
    palavrasSimples: [
      "Um programa à medida é feito para a tua empresa e abre-se no computador ou no telemóvel, como um site. Não se instala nada.",
      "A IA é um assistente que lê, resume e escreve. Prepara o trabalho, e quem decide és tu.",
    ],
    itens: [
      { texto: "Ficha de clientes num só sítio, em vez de cadernos e folhas soltas" },
      { texto: "Marcações pela internet, com lembrete ao cliente na véspera" },
      { texto: "Orçamentos e relatórios preenchidos com os dados que já tens" },
      { texto: "A IA a ler emails e pedidos e a preparar a resposta" },
      { texto: "Ligar os programas que já usas, para ninguém escrever duas vezes" },
    ],
    nota: "tudo isto faz-se à distância, por videochamada",
    perguntas: [
      { p: "Tenho de deixar os programas que já uso?", r: "Nem sempre. Muitas vezes o melhor é ligar o que já tens." },
      { p: "A IA vai substituir alguém da equipa?", r: "Não. Tira à equipa o trabalho repetido, para ter tempo para os clientes. As decisões continuam a ser vossas." },
    ],
  },
  {
    slug: "redes-e-suporte",
    titulo: "Redes, computadores e suporte",
    descricao: "Montar ou refazer a rede da empresa, Wi-Fi para clientes, computadores e cópias de segurança. No local nos distritos de Santarém e Lisboa.",
    cor: "azul",
    palavrasSimples: [
      "A rede são os cabos, o router e o Wi-Fi que ligam os computadores, a impressora, os pagamentos e a internet. Mal montada, fica tudo lento ou falha sem razão aparente.",
      "Uma cópia de segurança é uma cópia automática dos ficheiros importantes, guardada noutro sítio, para não perderes nada se um computador avariar.",
    ],
    itens: [
      { texto: "Montar ou refazer a rede do escritório ou da loja", onde: "no local" },
      { texto: "Wi-Fi para os clientes, à parte da rede da empresa", onde: "no local" },
      { texto: "Preparar computadores novos e impressoras", onde: "no local" },
      { texto: "Cópias de segurança automáticas dos ficheiros", onde: "à distância" },
      { texto: "Ajuda quando alguma coisa para", onde: "no local e à distância" },
    ],
    nota: "vou ao local nos distritos de Santarém e Lisboa",
    perguntas: [{ p: "Vens ao local?", r: "Sim, nos distritos de Santarém e Lisboa. O resto faz-se por videochamada, para todo o país." }],
  },
  {
    slug: "formacao",
    titulo: "Formação e mentoria",
    descricao: "Aprender a usar a IA e a informática do dia a dia com exemplos do teu negócio, para ti e para a tua equipa.",
    cor: "verde",
    palavrasSimples: [
      "Na formação aprendes a usar uma ferramenta com exemplos do teu negócio, não de um manual.",
      "Na mentoria falamos com regularidade e decidimos juntos o passo seguinte da empresa.",
    ],
    itens: [
      { texto: "Usar assistentes de IA, como o ChatGPT ou o Claude, para escrever, resumir e organizar" },
      { texto: "Pôr a equipa a usar um programa novo desde o primeiro dia" },
      { texto: "Informática do dia a dia: email, ficheiros na nuvem, palavras-passe seguras" },
      { texto: "Mentoria para decidir o que vale a pena digitalizar primeiro" },
    ],
    perguntas: [{ p: "Não percebo nada de informática. Isto é para mim?", r: "É. Explico sem palavras técnicas e só avançamos quando perceberes o que vais receber." }],
  },
  {
    slug: "belessa",
    titulo: "Belessa, para salões, estúdios e clínicas",
    descricao: "O programa de gestão da HN Hit Nails: agenda, marcações pela internet, equipa, caixa, faturas e loja. Ajudo-te a começar ou aderes sozinho.",
    cor: "azul",
    palavrasSimples: [
      "O Belessa é um programa de gestão para salões, estúdios e clínicas. A agenda, a equipa, a caixa, as faturas e a loja ficam no mesmo sítio, e o cliente marca sozinho pela internet.",
      "Podes aderir sozinho, ou eu ajudo-te a começar: pôr os serviços e a equipa, passar os clientes e ensinar quem trabalha contigo.",
    ],
    itens: [
      { texto: "Marcações pela internet, a qualquer hora" },
      { texto: "Lembrete ao cliente por notificação ou SMS antes da marcação" },
      { texto: "Faturas emitidas a partir do programa, pelo Moloni, um programa de faturação certificado" },
      { texto: "Ajuda a começar: serviços, equipa e clientes passados para o Belessa" },
    ],
    perguntas: [{ p: "Posso aderir sozinho?", r: "Sim: carrega no botão Aderir sozinho no Belessa, no topo desta página. Se preferires ajuda para começar, marca a conversa." }],
  },
];
