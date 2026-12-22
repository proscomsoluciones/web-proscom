import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticlesPage } from "@/lib/articles";
import { getBlogMetadata } from "@/lib/blog-seo";
import { BlogList } from "@/components/articles/BlogList";

interface BlogNumberedPageProps {
  params: Promise<{ numero: string }>;
}

/** La página 1 es /blog: aquí solo existen de la 2 en adelante. */
async function getNumberedPage(params: BlogNumberedPageProps["params"]) {
  const { numero } = await params;
  if (!/^[1-9]\d{0,3}$/.test(numero) || numero === "1") return undefined;
  const result = await getArticlesPage(Number(numero));
  return result.page <= result.totalPages ? result : undefined;
}

export async function generateStaticParams() {
  const { totalPages } = await getArticlesPage(1);
  // Con cacheComponents Next exige al menos una ruta: si todo cabe en /blog, la 2 responde 404.
  return Array.from({ length: Math.max(1, totalPages - 1) }, (_, i) => ({ numero: String(i + 2) }));
}

export async function generateMetadata({ params }: BlogNumberedPageProps): Promise<Metadata> {
  const result = await getNumberedPage(params);
  return result ? getBlogMetadata(result.page) : { title: "Página no encontrada" };
}

export default async function BlogNumberedPage({ params }: BlogNumberedPageProps) {
  const result = await getNumberedPage(params);
  if (!result) notFound();
  return <BlogList {...result} />;
}
