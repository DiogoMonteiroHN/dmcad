export type Ramo = { id: string; nome: string; antes: string[]; depois: string[]; destino: string };

/** Ideias para começar a conversa, não casos de clientes. */
export const RAMOS: Ramo[] = [
  { id: "cafe", nome: "Café ou restaurante", destino: "/programas-e-ia",
    antes: ["As reservas estão num caderno junto ao telefone.", "O Wi-Fi dos clientes é o mesmo da caixa.", "Sempre que um preço muda, reimprimes a ementa."],
    depois: ["Os clientes reservam pela internet e recebem lembrete.", "Os clientes têm um Wi-Fi só deles.", "A ementa muda-se no telemóvel."] },
  { id: "oficina", nome: "Oficina", destino: "/programas-e-ia",
    antes: ["Os trabalhos estão espalhados por papéis e chamadas.", "Os clientes ligam a perguntar se o carro já está pronto.", "Partiu-se uma peça de plástico que já ninguém vende."],
    depois: ["Os trabalhos estão numa lista, à vista de todos.", "O cliente recebe uma mensagem quando o carro está pronto.", "A peça é desenhada e impressa em 3D na madein3d, à parte da DMCAD."] },
  { id: "loja", nome: "Loja", destino: "/programas-e-ia",
    antes: ["O stock conta-se à mão no fim do mês.", "As encomendas chegam por Instagram e WhatsApp e perdem-se.", "A equipa não sabe usar metade do programa da caixa."],
    depois: ["O stock atualiza-se a cada venda.", "Os pedidos chegam todos ao mesmo sítio.", "A equipa teve formação e usa a caixa toda."] },
  { id: "salao", nome: "Salão ou clínica", destino: "/belessa",
    antes: ["A agenda é de papel e ninguém a vê de fora.", "Há clientes que faltam sem avisar.", "As faturas fazem-se à mão no fim do dia."],
    depois: ["Os clientes marcam pela internet.", "Antes da marcação recebem um lembrete por notificação ou SMS.", "As faturas saem do programa."] },
  { id: "escritorio", nome: "Escritório", destino: "/programas-e-ia",
    antes: ["Respondes aos mesmos emails todos os dias.", "Os ficheiros importantes estão só num computador.", "Copias dados de um programa para outro à mão."],
    depois: ["A IA prepara as respostas e tu aprovas.", "Há cópias de segurança automáticas.", "Os programas passam os dados entre si."] },
];
