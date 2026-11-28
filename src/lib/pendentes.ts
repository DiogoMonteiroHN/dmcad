/** Marca um dado que o Diogo ainda não deu (spec §11). Nunca chega a produção: ver scripts/sem-pendentes.mjs. */
export function pendente(oque: string): string {
  return `[a confirmar: ${oque}]`;
}
