import { LUCKYTARGET, SITE_URL } from "@/conteudo/site";

/** Dados estruturados da página inicial (schema.org): quem é, onde trabalha e quem fatura. */
export function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Person", "@id": `${SITE_URL}/#diogo`, name: "Diogo Monteiro", jobTitle: "Programador", address: { "@type": "PostalAddress", addressLocality: "Glória do Ribatejo", addressCountry: "PT" } },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#dmcad`,
        name: "DMCAD",
        url: SITE_URL,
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
