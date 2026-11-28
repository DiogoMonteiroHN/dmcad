/** Ocorrências de textos por confirmar (ver src/lib/pendentes.ts). */
export function encontrarPendentes(html) {
  return [...html.matchAll(/\[a confirmar[^\]]*\]|\[a tua foto\]/g)].map((m) => m[0]);
}

/** URLs absolutas noutro domínio que a página carrega sozinha (não conta as ligações <a>). */
export function recursosDeFora(html, dominio) {
  const padroes = [
    /<script[^>]*\ssrc="(https?:\/\/[^"]+)"/g,
    /<link[^>]*rel="(?:stylesheet|preload|icon|modulepreload)"[^>]*href="(https?:\/\/[^"]+)"/g,
    /<link[^>]*href="(https?:\/\/[^"]+)"[^>]*rel="(?:stylesheet|preload|icon|modulepreload)"/g,
    /<img[^>]*\ssrc="(https?:\/\/[^"]+)"/g,
    /<iframe[^>]*\ssrc="(https?:\/\/[^"]+)"/g,
  ];
  const urls = padroes.flatMap((p) => [...html.matchAll(p)].map((m) => m[1]));
  return urls.filter((u) => new URL(u).hostname.replace(/^www\./, "") !== dominio);
}
