import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, GraduationCap } from "lucide-react";
import { blogPagePath, type Article } from "@/lib/articles";
import { getBlogSchema } from "@/lib/blog-seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { PageHeroFx } from "@/components/motion/PageHeroFx";
import { reveal } from "@/components/motion/reveal";

interface BlogListProps {
  articles: Article[];
  page: number;
  totalPages: number;
}

const pageLink =
  "inline-flex items-center justify-center gap-1.5 min-w-11 h-11 px-4 rounded-xl border text-sm font-bold transition-colors";
const pageLinkIdle = `${pageLink} border-slate-200 text-[#071A35] hover:border-[#1479D4]/40 hover:text-[#1373C9]`;

/** Botones para recorrer las páginas del blog */
const Pagination: React.FC<Omit<BlogListProps, "articles">> = ({ page, totalPages }) => (
  <nav aria-label="Páginas del blog" className="mt-12 flex flex-wrap items-center justify-center gap-2">
    {page > 1 && (
      <Link href={blogPagePath(page - 1)} rel="prev" className={pageLinkIdle}>
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span className="sr-only sm:not-sr-only">Anterior</span>
      </Link>
    )}
    {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) =>
      n === page ? (
        <span key={n} aria-current="page" className={`${pageLink} border-[#071A35] bg-[#071A35] text-white`}>
          <span className="sr-only">Página </span>
          {n}
        </span>
      ) : (
        <Link key={n} href={blogPagePath(n)} className={pageLinkIdle}>
          <span className="sr-only">Página </span>
          {n}
        </Link>
      )
    )}
    {page < totalPages && (
      <Link href={blogPagePath(page + 1)} rel="next" className={pageLinkIdle}>
        <span className="sr-only sm:not-sr-only">Siguiente</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    )}
  </nav>
);

/** Una página del blog: la usan /blog y /blog/pagina/2 en adelante */
export const BlogList: React.FC<BlogListProps> = ({ articles, page, totalPages }) => {
  return (
    <div className="bg-white">
      <JsonLd data={getBlogSchema(articles)} />
      <section className="bg-[#071A35] text-white py-16 lg:py-20 border-b border-white/10 relative overflow-hidden">
        <PageHeroFx />
        <div {...reveal("blur")} className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">Blog de Proscom</h1>
          <p className="text-base sm:text-lg text-slate-300 mt-5 leading-relaxed">
            Guías y consejos sobre páginas web, tiendas online y sistemas para tu negocio, explicados en simple.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          ) : (
            <p className="text-center text-slate-600">Estamos preparando los primeros artículos.</p>
          )}

          {totalPages > 1 && <Pagination page={page} totalPages={totalPages} />}

          <Link
            href="/aprende"
            className="group mt-14 flex flex-col sm:flex-row sm:items-center gap-5 rounded-3xl border border-slate-200 bg-[#F3F6FA] p-7 hover:border-[#1479D4]/40 hover:shadow-lg transition-all"
          >
            <span className="grid place-items-center w-14 h-14 rounded-2xl bg-[#071A35] text-[#19C6E6] shrink-0">
              <GraduationCap className="w-7 h-7" aria-hidden="true" />
            </span>
            <span className="flex-1">
              <span className="block text-xl font-extrabold text-[#071A35]">Aprende con laboratorios interactivos</span>
              <span className="block text-sm text-slate-600 mt-1">
                Entiende en 3D cómo funcionan las páginas web, los pagos online, los dominios y más.
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1373C9]">
              Ver laboratorios <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
};
