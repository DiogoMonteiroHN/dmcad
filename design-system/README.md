# DMCAD

Software feito à {medida} para micro empresas. Feito por um programador do Ribatejo.

## A história

A DMCAD é de Diogo Monteiro, programador em Glória do Ribatejo. Faz software personalizável para micro empresas que não cabem num template: gestão de clientes, tarefas da equipa, sites e marcações.

A identidade junta as duas metades de quem a faz:

- **O Ribatejo.** As cores do tema claro vêm do traje do campino: o colete encarnado, o barrete verde, os calções azuis e a camisa branca.
- **As máquinas.** A letra é a Courier, nascida nas máquinas de escrever IBM dos anos 50 e 60. O tema escuro é o ecrã cor de âmbar dos computadores dos anos 80.

E o código está em tudo: o logótipo é uma linha de código com o cursor a piscar, e as palavras importantes aparecem entre chavetas.

## Logótipo

O logótipo é tipográfico: `{dm}_`, em Courier Prime a negrito (estilo `logotipo`).

- As chavetas usam `chaveta`, as letras `dm` usam `tinta`, o cursor `_` usa `cursor`.
- **Versão longa:** `{dm}_ dmcad`, para cabeçalhos de site e assinaturas de email.
- **Versão curta:** `{dm}_`, para foto de perfil, favicon e marca de água em vídeo.
- **Espaço livre** à volta: pelo menos a largura de uma chaveta.
- **Tamanho mínimo:** 24px de altura. Abaixo disso usa só `{dm}`.

Não fazer: trocar a letra, separar o cursor das chavetas, rodar, pôr sombra ou degradê, pintar as chavetas da mesma cor das letras.

## Cor

Há dois temas, com as mesmas regras de uso. Nos dois, a marca reconhece-se pelo `{dm}_`, pela letra e pelas chavetas, não por uma cor única.

| Token | Campino (claro) | Fósforo âmbar (escuro) | Uso |
| --- | --- | --- | --- |
| `fundo` | #F7F3EA | #1A1208 | Fundo da página |
| `tinta` | #1B2A4A | #FFB000 | Logótipo, títulos, terminal |
| `tinta-texto` | #1B2A4A | #FFD580 | Texto longo |
| `tinta-suave` | #4A5670 | #C98A00 | Legendas e comentários |
| `chaveta` | #C8102E | #FFD580 | Chavetas e palavra-chave |
| `cursor` | #1E5631 | #FFD580 | Cursor e "ok" |
| `acao` / `sobre-acao` | #C8102E / #FFFFFF | #FFB000 / #1A1208 | Botões |
| `linha` | #DCD5C6 | #3A2A12 | Divisórias (decorativo) |

Regras:

- O `ambar` (#FFB000) nunca é texto sobre fundo claro: não se lê.
- No tema escuro, parágrafos longos usam `tinta-texto` (#FFD580): muito texto em âmbar forte cansa a vista.
- Texto de botão sempre no estilo `botao` (18px, negrito), para ter contraste suficiente nos dois temas.
- Nunca mais de uma cor de destaque por bloco: ou a chaveta, ou o botão, ou o cursor puxam o olhar, não os três ao mesmo tempo.

## Letra

- **Courier Prime** (família `mono`): logótipo, títulos, linhas de terminal, código, botões. Dá a personalidade.
- **Atkinson Hyperlegible** (família `texto`): parágrafos e legendas. Foi desenhada para ser fácil de ler por pessoas com pouca visão; dá o conforto.

As duas são gratuitas no Google Fonts. Para as usar num site:

```html
<link href="https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Atkinson+Hyperlegible:wght@400;700&display=swap" rel="stylesheet">
```

Nunca usar a Courier em parágrafos com mais de três linhas.

## Voz

Fala-se por "tu", de forma próxima e direta, como um técnico de confiança que explica sem complicar.

- **Chavetas:** uma palavra-chave entre chavetas por frase, no máximo. "Software feito à {medida}." "Menos caos. Mais {negócio}." "A tua empresa não cabe num {template}."
- **Comentários:** notas e pequenos à-partes começam por `//`. "// sem contratos de fidelização".
- **Linhas de terminal:** para listar o que fica resolvido. "> clientes ........ ok".
- **Sem jargão:** nada de "SaaS", "stack" ou "API" sem explicar o que fazem pelo cliente.
- **Sem promessas inventadas:** nenhum número ou resultado que não seja real.
- **A IA ajuda, não substitui:** quando se fala de IA, é como ferramenta da equipa, nunca como substituta de pessoas.
- Sem emojis, sem política, sem religião.

## Formas e espaço

- Caixas de terminal e blocos de cor com cantos retos (`raio-0`); botões e cartões com `raio-2`.
- Margens generosas: `espaco-6` à volta das páginas e dos posts.
- Sem sombras e sem degradês: a marca é plana, como uma folha batida à máquina.
