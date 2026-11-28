/** O endereço sem parâmetros nem âncora: a contagem de visitas não leva utm, fbclid, gclid nem nada que identifique o clique. */
export function semParametros(url: string): string {
  try {
    const u = new URL(url);
    return `${u.origin}${u.pathname}`;
  } catch {
    return url.split(/[?#]/)[0];
  }
}
