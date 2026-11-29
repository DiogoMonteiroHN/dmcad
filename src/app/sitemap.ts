import type { MetadataRoute } from "next";
import { DEPARTAMENTOS } from "@/conteudo/departamentos";
import { ATUALIZADO, SITE_URL } from "@/conteudo/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [SITE_URL, ...DEPARTAMENTOS.map((d) => `${SITE_URL}/${d.slug}`), `${SITE_URL}/privacidade`].map((url) => ({ url, lastModified: ATUALIZADO }));
}
