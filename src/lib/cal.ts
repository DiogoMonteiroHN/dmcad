let utmGuardado = "";

/** Guarda os utm_* da primeira página aberta, para não se perderem ao mudar de página dentro do site. */
export function lembrarUtm(pesquisa: string): string {
  const utm = [...new URLSearchParams(pesquisa)].filter(([k]) => k.startsWith("utm_"));
  if (utm.length) utmGuardado = `?${new URLSearchParams(utm).toString()}`;
  return utmGuardado;
}

/** O link do Cal.com com os utm_* do endereço (para saber de que anúncio veio a marcação). */
export function urlMarcacao(base: string, pesquisa: string): string {
  const utm = [...new URLSearchParams(pesquisa)].filter(([k]) => k.startsWith("utm_"));
  if (utm.length === 0) return base;
  try {
    const url = new URL(base);
    for (const [k, v] of utm) url.searchParams.set(k, v);
    return url.toString();
  } catch {
    return base;
  }
}
