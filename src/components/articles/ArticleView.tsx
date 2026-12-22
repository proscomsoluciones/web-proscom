import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, CalendarDays, ChevronRight, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getSite } from "@/lib/content";
import { getRelatedArticles, type Article } from "@/lib/articles";
import { withResponsiveImages } from "@/lib/article-html";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ShareButtons } from "@/components/articles/ShareButtons";
import { PageHeroFx } from "@/components/motion/PageHeroFx";
import { reveal } from "@/components/motion/reveal";

const dateFormat = new Intl.DateTimeFormat("es-CL", { dateStyle: "long", timeZone: "America/Santiago" });

interface ArticleViewProps {
  article: Article;
  /** La vista previa no se comparte: un borrador todavía no tiene dirección pública */
  shareable?: boolean;
}

export const ArticleView = async ({ article, shareable = true }: ArticleViewProps) => {
  const [site, related] = await Promise.all([getSite(), getRelatedArticles(article)]);
  const whatsappUrl = `${site.whatsappUrl}?text=${encodeURIComponent(
    `Hola, leí "${article.titulo}" en la web de Proscom y me gustaría cotizar.`
  )}`;

  return (
    <article className="bg-white">
      <header className="bg-[#071A35] text-white pt-10 pb-14 lg:pb-16 border-b border-white/10 relative overflow-hidden">
        <PageHeroFx />
        <div {...reveal("blur")} className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
          <nav aria-label="Miga de pan" className="mb-6">
            <ol className="flex items-center gap-2 text-xs text-slate-400">
              <li><Link href="/" className="hover:text-white">Inicio</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-3 h-3" /></li>
              <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
              <li aria-hidden="true"><ChevronRight className="w-3 h-3" /></li>
              <li aria-current="page" className="text-[#19C6E6] font-medium truncate">{article.titulo}</li>
            </ol>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{article.titulo}</h1>
          <p className="text-base sm:text-lg text-slate-300 mt-4 leading-relaxed">{article.resumen}</p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-400 mt-5">
            {article.publicado && (
              <span className="flex items-center gap-1.5">
                <CalendarDays className="w-4 h-4" aria-hidden="true" />
                <time dateTime={article.publicado}>{dateFormat.format(new Date(article.publicado))}</time>
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" aria-hidden="true" /> {article.minutos} min de lectura
            </span>
          </p>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {article.imagen && (
          <div className="relative aspect-video mb-8 overflow-hidden rounded-3xl">
            <Image
              src={article.imagen.url}
              alt={article.imagen.texto}
              fill
              preload
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        )}

        <div className="article-body" dangerouslySetInnerHTML={{ __html: withResponsiveImages(article.html) }} />

        {shareable && <ShareButtons url={`${siteConfig.url}/blog/${article.slug}`} title={article.titulo} />}

        <section className="mt-14 rounded-3xl bg-[#071A35] text-white p-8">
          <h2 className="text-2xl font-extrabold">¿Lo necesitas en tu negocio?</h2>
          <p className="text-slate-300 mt-2">Cuéntanos qué necesitas y te ayudamos a definirlo.</p>
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <Link href="/contacto" className="inline-flex items-center justify-center rounded-xl bg-[#1373C9] hover:bg-[#1688F5] px-5 py-3 text-sm font-bold">
              Cotizar
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-5 py-3 text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
            </a>
            {article.servicio && (
              <Link href={article.servicio.ruta} className="inline-flex items-center justify-center gap-2 px-2 py-3 text-sm font-semibold text-[#19C6E6] hover:text-white">
                {article.servicio.nombre} <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </section>

        <Link href="/blog" className="inline-flex items-center gap-2 mt-10 text-sm font-bold text-[#1373C9] hover:underline">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Volver al blog
        </Link>
      </div>

      {related.length > 0 && (
        <section className="bg-[#F3F6FA] border-t border-slate-200 py-14 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071A35] mb-8">Sigue leyendo</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((a) => (
                <ArticleCard key={a.slug} article={a} heading="h3" />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
};
