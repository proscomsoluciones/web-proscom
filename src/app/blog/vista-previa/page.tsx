import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticlePreview } from "@/lib/articles";
import { ArticleView } from "@/components/articles/ArticleView";

export const metadata: Metadata = {
  title: "Vista previa",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

interface PreviewPageProps {
  searchParams: Promise<{ token?: string | string[] }>;
}

async function Preview({ searchParams }: PreviewPageProps) {
  const { token } = await searchParams;
  const article = typeof token === "string" ? await getArticlePreview(token) : undefined;
  if (!article) notFound();
  return <ArticleView article={article} shareable={false} />;
}

export default function PreviewPage({ searchParams }: PreviewPageProps) {
  return (
    <>
      <p className="bg-amber-100 text-amber-950 text-center text-sm font-semibold px-4 py-2">
        Vista previa: así se ve lo último que guardaste en el panel.
      </p>
      <Suspense fallback={<p className="py-24 text-center text-slate-600">Cargando vista previa…</p>}>
        <Preview searchParams={searchParams} />
      </Suspense>
    </>
  );
}
