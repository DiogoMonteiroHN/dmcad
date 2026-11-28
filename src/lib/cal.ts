/** O link do Cal.com com os utm_* do endereço atual (para saber de que anúncio veio a marcação). */
export function urlMarcacao(base: string, pesquisa: string): string {
  const utm = [...new URLSearchParams(pesquisa)].filter(([k]) => k.startsWith("utm_"));
  if (utm.length === 0) return base;
  const url = new URL(base);
  for (const [k, v] of utm) url.searchParams.set(k, v);
  return url.toString();
}
