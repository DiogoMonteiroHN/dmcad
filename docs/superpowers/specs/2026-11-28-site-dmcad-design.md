# Site da DMCAD — documento do projeto

Data: 28/11/2026 · Dono: Diogo Monteiro · Estado: **aprovado pelo Diogo a 28/11/2026**

Mockup de referência (versão 6): https://claude.ai/artifact/4gfVC994Xt37NRiqdk2N6c
(ficheiro de origem: `Main.dc.html` do canvas). Sistema de design: https://claude.ai/artifact/CHxu2ajnF736NwZQcRpvAZ
(cópia em `design-system/` deste repositório, a acrescentar na construção: `README.md`, `tokens.css`, `tokens.json`).

## 1. Intenção e porquê

A DMCAD é a marca pessoal do Diogo. O site é a **porta de entrada pessoal para os departamentos da Luckytarget, Lda.**,
empresa do grupo HN Hit Nails, fora das unhas. Quem entra deve:

1. sentir que está a lidar com a HN e que pode confiar;
2. perceber que ali tem ajuda para o seu negócio, seja ele qual for;
3. marcar uma conversa gratuita de 30 minutos por videochamada.

Porquê (Diogo, 28/11/2026): «quero transformar os meus projetos em projetos da Luckytarget: quanto mais eles ganham,
mais eu ganho». O cliente contrata e paga à Luckytarget.

## 2. Para quem

Donos de micro empresas (café, oficina, loja, salão ou clínica, escritório) que perdem tempo com tarefas repetidas e
papelada, ou não têm tempo para gerir. Muitos não percebem nada de informática e abrem o site no telemóvel.

## 3. Objetivos, não-objetivos e anti-objetivos

**Objetivos**
- Cada página leva a uma só ação: marcar a conversa de 30 minutos no Cal.com (página à parte).
- Explicar cada serviço em linguagem simples («em palavras simples»), com exemplos concretos.
- Mostrar a ligação à HN e à Luckytarget como razão para confiar.
- Uma página por departamento, pronta a receber anúncios e pesquisas no Google.

**Não-objetivos (agora)**
- Pixel da Meta, etiqueta do Google ou qualquer medição com cookies (pede aviso de consentimento; fica para depois).
- Blogue, área de cliente, loja, pagamentos, formulários próprios.
- Versão em espanhol ou inglês.

**Anti-objetivos (falha mesmo que funcione)**
- Números, resultados, testemunhos ou casos de clientes inventados (regra da marca: «sem promessas inventadas»).
- Cara de site gerado por IA: rótulos por cima de cada título, cartões iguais arredondados, setas em todos os botões,
  «A · B · C», fita a correr, animações de entrada em cada secção.
- A IA apresentada como substituta de pessoas.
- Carregar alguma coisa de terceiros sem a pessoa pedir (fontes, vídeos, scripts).

## 4. Restrições

- **Marca:** o sistema de design da DMCAD manda (Courier Prime e Atkinson Hyperlegible; temas «campino» e «âmbar»;
  cores do campino em blocos; sem sombras nem degradês; uma cor de destaque por bloco; chavetas no máximo uma por frase;
  `//` para comentários; tratamento por «tu»).
- **HN Hit Nails:** marca presente mas discreta (assinatura «DMCAD, do grupo HN Hit Nails» e uma linha com ligações). Autorização do Diogo
  para mostrar o Belessa (28/11/2026). Precisa dos ficheiros do logótipo da HN.
- **Identificação do prestador** sempre acessível (rodapé de todas as páginas): Luckytarget, Lda., morada, NIF, email,
  telefone. Dados atuais em `Belessa-v2/src/lib/textos-site.ts` (`IDENTIFICACAO`); fonte legal citada em
  `Belessa-v2/docs/desenho/site-belessa.md` (DL 7/2004, art. 10.º, n.º 1; Diretiva 2000/31/CE, art. 5.º, n.º 1).
  Email e telefone a usar neste site: por confirmar (ver §10).
- **Dados pessoais:** a Luckytarget é responsável pelos dados de quem marca. Parte-se da política de privacidade
  que a Luckytarget já tem (`Belessa-v2/src/lib/textos-legais.ts`), acrescentando a marcação pelo Cal.com e os serviços
  da DMCAD (decisão minha, Claude; revisão por advogado recomendada antes de publicar). Fontes servidas pelo próprio site, não pelo Google.
- **Alojamento:** Vercel. Decisão do Diogo (28/11/2026): plano Hobby até estar pronto, Pro depois. Os termos do Hobby
  dizem «personal or non-commercial use» (vercel.com/legal/terms). Alternativa a verificar: a equipa Vercel «HN Hit Nails»
  (onde está o Belessa), se for Pro.
- **Língua:** português de Portugal, masculino universal.
- **Acessibilidade:** contraste 4,5:1 (3:1 em texto ≥24 px) nos dois temas e nos blocos de cor; alvos de toque ≥44 px;
  teclado; movimento reduzido respeitado; nada que só funcione com o rato.

## 5. Abordagens consideradas

1. **Uma página só com tudo.** Mais rápida; fraca para anúncios e Google; já se viu no mockup que fica longa demais.
2. **Página inicial de confiança + uma página por departamento.** ← **escolhida pelo Diogo (28/11/2026)**. A inicial dá
   confiança e mostra a amplitude; cada departamento tem página curta para anúncios e pesquisa; partilham componentes.
3. **Sites separados por departamento.** Dispersa a confiança que se quer juntar. Posta de parte.

Tecnologia: Next.js, Tailwind, Motion e Three.js, exportado como páginas estáticas. *É recomendação minha (Claude); o
Diogo escolheu a Vercel e não contestou a forma de construir, mas não a escolheu expressamente.*

## 6. Páginas

| Rota | Para quê |
|---|---|
| `/` | Confiança e amplitude: quem é o Diogo, a HN por trás, «ajuda para o teu negócio, seja ele qual for», os departamentos, uma ação. |
| `/programas-e-ia` | Programas à medida e automação com IA. |
| `/redes-e-suporte` | Redes, computadores, cópias de segurança, ajuda quando algo pára. No local nos distritos de Santarém e Lisboa. |
| `/formacao` | Formação e mentoria em IA e informática. |
| `/belessa` | Para salões, estúdios e clínicas. Duas saídas (Diogo, 28/11/2026): **marcar conversa** para a ajuda paga a começar (configurar, importar, formar a equipa) e **aderir sozinho** em belessa.pt com o código de revendedor da DMCAD (`https://www.belessa.pt/aderir?convite=<CÓDIGO>`, formato lido em `Belessa-v2/src/app/(app)/revendedor/codigo/page.tsx`). É a única página com ligação externa a meio. |
| `/impressao-3d` | Modelação e impressão 3D (madein3d). **Fora desta construção** (decisão minha, Claude): entra depois de a madein3d passar para a Luckytarget. Até lá, uma linha com ligação para madein3d.pt e a figura da peça em CSS (sem Three.js). |
| `/privacidade` | Política de privacidade (quem é responsável, que dados, Cal.com, direitos). |

### 6.1 Página inicial (ordem)

1. Cabeçalho: logótipo `{dm}_ dmcad` + «do grupo HN Hit Nails»; menu com os departamentos; botão «Marcar conversa»
   sempre visível (também no telemóvel); troca de tema escuro/claro com texto simples («Ecrã escuro»).
2. Abertura: título (por decidir, §10), uma frase sobre quem é o Diogo e o que faz, botão de marcar **no primeiro ecrã do
   telemóvel**, «É por videochamada e não custa nada.»
3. A secretária: a animação dos papéis que se arrumam (única animação automática; ver §7).
4. Ligação à HN, discreta (Diogo, 28/11/2026: «não quero criar muitas referências dessas»): uma linha a dizer que a
   DMCAD faz parte do grupo HN Hit Nails, com ligações para www.hnhitnails.com e academy.hnhitnails.com. **Sem números,
   anos nem selos** da HN. Franquias e formadoras nunca se nomeiam.
5. «O que me costumam dizer, e o que eu faço»: tabela de frases → resposta, cada linha leva à página do departamento.
   Frases **sem aspas** (não são citações de clientes).
6. Os departamentos: uma faixa de cor por departamento, com 2–3 linhas e ligação à página dele.
7. «Como podia ser no teu negócio»: abas por ramo (café, oficina, loja, salão ou clínica, escritório) com «Hoje /
   Depois»; aviso «ideias para começar a conversa, não casos de clientes». O ramo «salão ou clínica» leva ao Belessa.
8. Belessa como trabalho feito (bloco azul), com captura real da conta de testes `qa@hncare.pt` e a ilustração.
9. Como trabalho: conversa → proposta → trabalho → entrega (sequência real).
10. Quem sou: foto real, texto na primeira pessoa (§10: confirmar frases).
11. Perguntas: respostas sempre visíveis; inclui «Vens ao local?» e «Em quanto tempo me respondes?».
12. Fecho encarnado: «A tua empresa não cabe num {template}.» + botão.
13. Rodapé: identificação da Luckytarget, contactos, privacidade, Livro de Reclamações eletrónico (o mesmo que o site
    do Belessa já mostra desde 24/10/2026),
    ligações a belessa.pt e madein3d.pt.

### 6.2 Página de departamento (modelo comum)

Título igual ao que os anúncios dirão · «em palavras simples» · o que faço (lista; nas redes, «no local / à distância»)
· uma figura interativa (email passo a passo; esquema da rede; peça 3D) · exemplo honesto · perguntas do departamento ·
botão de marcar (topo, meio e fim) · faixa HN · rodapé. Sem menu de saída desnecessário nem ligações externas a meio.

## 7. Movimento e interação

- **Uma** animação automática: a secretária. O estado-base é a lista **já arrumada**; a animação só existe com
  `prefers-reduced-motion: no-preference`, corre 2 vezes e pára; anima só `transform` e `opacity`.
- O título escreve-se letra a letra só se couber sem cortar a 360 px; senão aparece inteiro.
- Tudo o resto anima **por ação da pessoa**: botão «Ver o que a IA faz» (email passo a passo, com `aria-live`), botão
  «Ver os dados a circular» (rede), botão «Imprimir a peça» (3D). Nada de «passa o rato».
- Abas com `tablist` / `tab` / `tabpanel`.

## 8. Técnica

- Next.js (App Router) com export estático; Tailwind 4 com os tokens do sistema de design (`tokens.css` como fonte única,
  nomes do sistema: `--verde-barrete`, `--azul-calcao`, …); Motion só onde o CSS não chega, com
  `MotionConfig reducedMotion="user"`.
- Fontes com `next/font` (servidas pelo site).
- Tema: segue o sistema por omissão, escolha guardada no browser, aplicada antes de pintar (sem piscar).
- Peça 3D (só quando `/impressao-3d` entrar, fora desta construção): imagem parada por omissão; Three.js (sem React Three Fiber) só carrega quando a pessoa carrega no botão, nunca
  com movimento reduzido ou sem WebGL; modelo GLB comprimido servido pelo site (direitos do modelo por confirmar).
- SEO: `lang="pt-PT"`, título e descrição por página, canónico, imagem de partilha 1200×630, `sitemap`, `robots`, dados
  estruturados `Person` + `ProfessionalService` (`areaServed`: distritos de Santarém e Lisboa; `provider`: Luckytarget).
- Blocos de cor: o `tokens.css` do sistema não os define; seguem as cores de `[data-cor=…]` do mockup (decisão minha,
  Claude) e propõem-se depois ao sistema de design.
- Cabeçalhos de segurança em `vercel.json` (o export estático ignora os do `next.config`).
- Medição: Vercel Web Analytics (sem cookies). Eventos próprios só no Pro; a contagem que vale é a de marcações no Cal.com.
- Botões de marcar apontam para o link do Cal.com (com `utm_*` passados quando existirem).
- Testes mínimos: o build falha se encontrar `[a confirmar` ou `[a tua foto]`; contraste dos pares de cor; nenhum pedido
  para fora do domínio no carregamento da página.
- Verificação antes de publicar: 360 e 1180 px, os dois temas, só teclado, movimento reduzido, Lighthouse no telemóvel.

## 9. Textos

Base: os textos da versão 6 do mockup, com estas correções já decididas:
- «ponho a IA a tratar do trabalho repetido» → «ponho a IA a preparar o trabalho repetido, e tu decides».
- Tirar «num minuto» e qualquer número sem fonte.
- Tirar as aspas das frases da tabela.
- «Para a tua empresa faço o mesmo» → frase que diga o papel real do Diogo no Belessa (por confirmar).
- Nada de «[a confirmar…]» no site publicado.

## 10. Decidido pelo Diogo

- Público e ação: donos de micro empresas, marcar conversa (28/11/2026).
- Conversa: 30 minutos, videochamada, gratuita.
- Presencial: distritos de Santarém e Lisboa.
- Autorização para mostrar o Belessa; quem paga é a Luckytarget; os projetos do Diogo passam a ser da Luckytarget.
- Alojamento na Vercel, Hobby agora e Pro quando pronto.
- Estrutura: opção 2.
- Página do Belessa: ajuda paga a começar **e** adesão direta, com código de revendedor da DMCAD.
- Ligação à HN: uma linha «do grupo HN Hit Nails» com hnhitnails.com e academy.hnhitnails.com; sem números, anos nem
  selos; nunca franquias nem formadoras.
- Visual: mais cor (blocos do campino), sem cara de IA, explicações em linguagem simples.
- Marcações no Cal.com, aceitando que os dados são tratados nos EUA (Quadro de Privacidade UE-EUA e cláusulas-tipo, cal.com/privacy lido a 28/11/2026).
- Contactos: ola@dmcad.pt (desde 28/11/2026; antes diogo.monteiro@hnhitnails.com), +351 927 243 450; preço só na proposta depois da conversa; apoio por mensalidade opcional ou à hora; resposta no mesmo dia útil; dados das aplicações num servidor na UE, em nome do cliente, cópia diária; código de revendedor ZHRPW6TUDM.
- Política de privacidade publicada sem revisão por advogado (Diogo, 28/11/2026: «aceito publicar como está»).

## 11. Em aberto (só o Diogo pode responder)

1. Link do Cal.com (e as perguntas da marcação: serviço e «como soube da DMCAD»).
2. Título da página inicial: manter «Menos papelada. Mais {negócio}.» ou outro.
3. Preço: valores de referência / «a partir de» / só proposta.
4. Apoio depois da entrega (incluído, à hora, mensalidade) e tempo de resposta.
5. Formato dos cursos (presencial, online, os dois).
6. Onde ficam os dados das aplicações dos clientes e que cópias de segurança se fazem.
7. Email e telefone do site (ola@dmcad.pt? telefone da Luckytarget?); domínio dmcad.pt (registo em nome de quem).
8. Ficheiros do logótipo HN; foto do Diogo; fotos reais (peças 3D, redes montadas).
9. Papel do Diogo no Belessa, em uma frase; números do Belessa que se podem mostrar.
10. Passagem da madein3d para a Luckytarget (com a HN e o contabilista): data.
11. Código de revendedor da DMCAD no Belessa (criado pelo Diogo em `/admin/revendedores`) e preço da ajuda a começar.
    Confirmar que a adesão com `?convite=` já liga a casa ao revendedor: a 21/10/2026 ainda não ligava
    (`Belessa-v2/docs/desenho/modulo-belessa-no-hub.md`, «O link do revendedor só funciona quando o `/aderir` escrever»).
12. (resolvido) Ligação à HN: só a linha e as duas ligações, sem números (Diogo, 28/11/2026).

## 12. Deixado ao construtor

Nomes de componentes e pastas, divisão do CSS, escolha de componentes do 21st.dev (com licença revista um a um), forma
exata das ilustrações, ordem de construção das páginas.
