import { EMAIL, LUCKYTARGET, SITE_URL, TELEFONE } from "@/conteudo/site";

/** Dados estruturados da página inicial (schema.org): quem é, onde trabalha e a empresa que fatura. */
export function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", "@id": `${SITE_URL}/#diogo`, name: "Diogo Monteiro", jobTitle: "Programador", address: { "@type": "PostalAddress", addressLocality: "Glória do Ribatejo", addressCountry: "PT" } },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#dmcad`,
        name: "DMCAD",
        url: SITE_URL,
        image: `${SITE_URL}/partilha.png`,
        email: EMAIL,
        telephone: TELEFONE.replace(/\s/g, ""),
        address: { "@type": "PostalAddress", addressLocality: "Glória do Ribatejo", addressRegion: "Santarém", addressCountry: "PT" },
        founder: { "@id": `${SITE_URL}/#diogo` },
        areaServed: [
          { "@type": "AdministrativeArea", name: "Distrito de Santarém" },
          { "@type": "AdministrativeArea", name: "Distrito de Lisboa" },
        ],
        parentOrganization: { "@type": "Organization", name: LUCKYTARGET.nome, vatID: `PT${LUCKYTARGET.nif.replace(/\s/g, "")}`, address: LUCKYTARGET.morada },
      },
    ],
  };
}
