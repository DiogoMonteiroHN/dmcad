import type { Metadata } from "next";
import { EMAIL, LUCKYTARGET } from "@/conteudo/site";
import { openGraph } from "@/lib/partilha";

export const metadata: Metadata = { openGraph: openGraph("/privacidade"), title: "Privacidade", description: "Como a Luckytarget trata os dados de quem visita o site da DMCAD e marca uma conversa." };

const SECCOES: { t: string; p: string[] }[] = [
  { t: "1. Quem é responsável", p: [`O responsável pelos dados recolhidos neste site é a ${LUCKYTARGET.nome}, NIF ${LUCKYTARGET.nif}, ${LUCKYTARGET.morada}, empresa do grupo HN Hit Nails que presta e fatura os serviços da DMCAD.`] },
  { t: "2. Que dados tratamos", p: [
    "Quando marcas uma conversa, o Cal.com recolhe o que escreves no formulário de marcação: o teu nome, o teu email e as respostas às perguntas que lá estiverem.",
    "Quando nos escreves por email, tratamos o que nos envias.",
    "Para contar visitas usamos o Vercel Web Analytics, que não usa cookies nem guarda quem és. Antes de contar, tiramos do endereço os parâmetros (por exemplo, os que vêm dos anúncios), para não ficar nada que identifique o clique.",
    "Se mudares para ecrã escuro ou claro, o browser guarda essa escolha (e só essa) no teu aparelho, para a próxima visita abrir igual. Não guarda mais nada.",
  ] },
  { t: "3. Para quê, e com que base legal", p: [
    "Para preparar e fazer a conversa que marcaste, responder ao que nos escreves e, se quiseres, enviar-te uma proposta: diligências pré-contratuais a teu pedido (RGPD, art. 6.º/1-b).",
    "Se passares a ser cliente, para faturar e cumprir as obrigações fiscais: obrigação legal (RGPD, art. 6.º/1-c).",
    "Para saber quantas pessoas visitam o site e que páginas veem, sem as identificar: interesse legítimo (RGPD, art. 6.º/1-f). Podes opor-te (RGPD, art. 21.º).",
  ] },
  { t: "4. Com quem partilhamos", p: [
    "Com o Cal.com, que gere a agenda das marcações. O Cal.com é uma empresa dos Estados Unidos e trata os dados nos Estados Unidos, ao abrigo do Quadro de Privacidade de Dados UE-EUA e, quando este não se aplica, das cláusulas contratuais-tipo da União Europeia (cal.com/privacy, lido a 28/11/2026).",
    "Com a Vercel, onde o site está alojado e que conta as visitas sem cookies. A Vercel é uma empresa dos Estados Unidos e pode tratar dados, como o endereço IP, nos Estados Unidos, ao abrigo do Quadro de Privacidade de Dados UE-EUA ou de cláusulas contratuais-tipo (vercel.com/legal/privacy-policy, lido a 28/11/2026).",
    "Se chegares por um anúncio, o botão de marcar passa ao Cal.com a origem do anúncio (por exemplo, utm_source), sem nenhum dado teu.",
    "Com a Cal Video, a videochamada do próprio Cal.com, quando a conversa é feita por lá.",
    "Com o fornecedor de email do domínio dmcad.pt, por onde passam os emails que nos envias.",
    "Se passares a ser cliente, com o programa de faturação e o contabilista da Luckytarget, para emitir e guardar as faturas.",
    "A página de marcação do Cal.com pode guardar cookies próprios; isso é explicado na política do Cal.com.",
    "Não vendemos dados a ninguém.",
  ] },
  { t: "5. Quanto tempo guardamos", p: [
    "Os dados de quem marca uma conversa ou nos escreve, e não chega a ser cliente, guardam-se durante 12 meses depois do último contacto e depois apagam-se.",
    "Se passares a ser cliente, os documentos de faturação guardam-se pelo prazo que a lei fiscal exige.",
  ] },
  { t: "6. Os teus direitos", p: [
    "Tens direito a aceder aos teus dados, corrigi-los, apagá-los, limitar o seu tratamento ou opor-te a ele, e a recebê-los num formato que possas levar para outro lado.",
    `Para isso escreve para ${EMAIL}.`,
    "Podes também apresentar reclamação à Comissão Nacional de Proteção de Dados (CNPD), em www.cnpd.pt.",
  ] },
];

export default function Privacidade() {
  return (
    <main id="conteudo" className="mx-auto flex max-w-[760px] flex-col gap-8 px-6 py-16">
      <h1 className="m-0 font-mono text-[clamp(1.875rem,5vw,3rem)] font-bold text-tinta">Privacidade</h1>
      <p className="m-0 text-[0.9375rem] text-tinta-suave">Última atualização: 28 de novembro de 2026.</p>
      {SECCOES.map((s) => (
        <section key={s.t} className="flex flex-col gap-3">
          <h2 className="m-0 font-mono text-[1.375rem] font-bold text-tinta">{s.t}</h2>
          {s.p.map((p) => <p key={p} className="m-0 text-[1.0625rem] leading-[1.6]">{p}</p>)}
        </section>
      ))}
    </main>
  );
}
