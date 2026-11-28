export type Passo = 1 | 2 | 3 | 4;

export function proximoPasso(n: Passo): Passo {
  return n === 4 ? 1 : ((n + 1) as Passo);
}

export const ROTULOS_PASSO: Record<Passo, string> = {
  1: "Ver o que a IA faz",
  2: "Ver a resposta preparada",
  3: "Aprovar e enviar",
  4: "Ver outra vez",
};
