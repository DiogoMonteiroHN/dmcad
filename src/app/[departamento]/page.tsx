import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEPARTAMENTOS } from "@/conteudo/departamentos";
import { openGraph } from "@/lib/partilha";
import { PaginaDepartamento } from "@/components/seccoes/PaginaDepartamento";

type Props = { params: Promise<{ departamento: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return DEPARTAMENTOS.map((d) => ({ departamento: d.slug }));
}

function encontrar(slug: string) {
  return DEPARTAMENTOS.find((d) => d.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = encontrar((await params).departamento);
  return d ? { title: d.titulo, description: d.descricao, openGraph: { ...openGraph(`/${d.slug}`), title: d.titulo, description: d.descricao } } : {};
}

export default async function Pagina({ params }: Props) {
  const d = encontrar((await params).departamento);
  if (!d) notFound();
  return <PaginaDepartamento d={d} />;
}
