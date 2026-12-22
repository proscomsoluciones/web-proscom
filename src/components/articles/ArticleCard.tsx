import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import type { Article } from "@/lib/articles";

interface ArticleCardProps {
  article: Article;
  /** Nivel del título: h3 cuando la tarjeta va dentro de una sección con su propio h2 */
  heading?: "h2" | "h3";
}

/** Tarjeta de un artículo: la usan el blog y la portada */
export const ArticleCard: React.FC<ArticleCardProps> = ({ article, heading: Heading = "h2" }) => {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className="group h-full flex flex-col rounded-3xl border border-slate-200 bg-white overflow-hidden hover:border-[#1479D4]/40 hover:shadow-lg transition-all"
    >
      {article.imagen && (
        <span className="relative block aspect-video">
          <Image
            src={article.imagen.url}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
            className="object-cover"
          />
        </span>
      )}
      <span className="flex flex-1 flex-col p-7">
        <Heading className="text-xl font-extrabold text-[#071A35] group-hover:text-[#1373C9] transition-colors">{article.titulo}</Heading>
        <span className="block text-sm text-slate-600 leading-relaxed mt-3">{article.resumen}</span>
        <span className="flex items-center justify-between pt-6 mt-auto text-sm">
          <span className="flex items-center gap-1 text-slate-500">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" /> {article.minutos} min
          </span>
          <span className="inline-flex items-center gap-1.5 font-bold text-[#1373C9]">
            Leer <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </span>
      </span>
    </Link>
  );
};
