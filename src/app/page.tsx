import { Abertura } from "@/components/seccoes/Abertura";
import { Secretaria } from "@/components/seccoes/Secretaria";
import { ComecarQuandoVisivel } from "@/components/seccoes/ComecarQuandoVisivel";
import { LigacaoHN } from "@/components/seccoes/LigacaoHN";
import { Frases } from "@/components/seccoes/Frases";
import { Departamentos } from "@/components/seccoes/Departamentos";
import { Impressao3D } from "@/components/seccoes/Impressao3D";
import { ComoPodiaSer } from "@/components/seccoes/ComoPodiaSer";
import { Belessa } from "@/components/seccoes/Belessa";
import { ComoTrabalho } from "@/components/seccoes/ComoTrabalho";
import { QuemSou } from "@/components/seccoes/QuemSou";
import { Perguntas } from "@/components/seccoes/Perguntas";
import { Fecho } from "@/components/seccoes/Fecho";
import { BotaoMarcar } from "@/components/marca/BotaoMarcar";
import { PERGUNTAS } from "@/conteudo/perguntas";
import { jsonLd } from "@/lib/json-ld";
import { DesenhoPeca, DesenhoPrograma, DesenhoRede, Fio } from "@/components/planta/Desenhos";
import { EscolhaProvider } from "@/components/escolha/EscolhaProvider";

export default function Inicio() {
  return (
    <main id="conteudo">
      <EscolhaProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
      <Abertura />
      <div className="com-fio">
        <Fio />
        <div className="mx-auto flex max-w-[1120px] flex-col gap-4 px-6 pb-16">
          <ComecarQuandoVisivel>
            <Secretaria />
          </ComecarQuandoVisivel>
          <LigacaoHN />
        </div>
        <div className="mx-auto max-w-[1120px] px-6 pb-20">
          <DesenhoRede />
        </div>
        <Frases />
        <div className="mx-auto max-w-[1120px] px-6 pb-20">
          <DesenhoPrograma />
        </div>
        <Departamentos />
        <div className="mx-auto -mt-12 max-w-[1120px] px-6 pb-20">
          <BotaoMarcar />
        </div>
        <div className="mx-auto max-w-[1120px] px-6 pb-10">
          <DesenhoPeca />
        </div>
        <Impressao3D />
        <ComoPodiaSer />
        <div className="mx-auto -mt-12 max-w-[1120px] px-6 pb-24">
          <BotaoMarcar />
        </div>
      </div>
      <Belessa />
      <ComoTrabalho />
      <div className="mx-auto -mt-12 max-w-[1120px] px-6 pb-24">
        <BotaoMarcar />
      </div>
      <QuemSou />
      <Perguntas lista={PERGUNTAS} />
      <Fecho />
      </EscolhaProvider>
    </main>
  );
}
