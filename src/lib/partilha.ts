import type { Metadata } from "next";

/** Open Graph de uma página: o mesmo para todas, com o endereço dela (og:url). */
export function openGraph(caminho: string): Metadata["openGraph"] {
  return { type: "website", locale: "pt_PT", siteName: "DMCAD", url: caminho, images: [{ url: "/partilha.png", width: 1200, height: 630 }] };
}
