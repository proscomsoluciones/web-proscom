import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticle, getArticles } from "@/lib/articles";
import { getArticleMetadata, getArticleSchema } from "@/lib/blog-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleView } from "@/components/articles/ArticleView";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = await getArticles();
  // Con cacheComponents Next exige al menos una ruta. Si aún no hay artículos
  // publicados se entrega una inexistente, que responde 404.
  return articles.length > 0 ? articles.map((a) => ({ slug: a.slug })) : [{ slug: "_sin-articulos" }];
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  return article ? getArticleMetadata(article) : { title: "Artículo no encontrado" };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();

  return (
    <>
      <ArticleView article={article} />
      <JsonLd data={getArticleSchema(article)} />
    </>
  );
}
