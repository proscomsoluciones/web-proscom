import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { blogPagePath, type Article } from "@/lib/articles";
import { getBreadcrumbSchema } from "@/lib/schema";

/** Lo que leen Google y las redes sociales sobre el blog y cada artículo. */

const organization = {
  "@type": "Organization",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  url: siteConfig.url,
  logo: { "@type": "ImageObject", url: `${siteConfig.url}/brand/logotipo.png` },
};

const blog = { "@type": "Blog", "@id": `${siteConfig.url}/blog#blog`, name: "Blog de Proscom", url: `${siteConfig.url}/blog` };

const articleUrl = (article: Article) => `${siteConfig.url}/blog/${article.slug}`;

const BLOG_DESCRIPTION =
  "Guías y consejos de Proscom sobre páginas web, tiendas online y sistemas para negocios en Chile, explicados en simple.";

export function getBlogMetadata(page: number): Metadata {
  const title = page === 1 ? "Blog: consejos para vender más y ordenar tu negocio" : `Blog: artículos para tu negocio, página ${page}`;
  const description = page === 1 ? BLOG_DESCRIPTION : `Página ${page}. ${BLOG_DESCRIPTION}`;
  const url = `${siteConfig.url}${blogPagePath(page)}`;
  const image = { url: "/images/hero/header-hero.png", width: 1200, height: 630, alt: "Blog de Proscom" };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: siteConfig.name, locale: "es_CL", type: "website", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export function getArticleMetadata(article: Article): Metadata {
  const title = article.tituloGoogle || article.titulo;
  const description = article.descripcionGoogle || article.resumen;
  const images = article.imagen ? [{ url: article.imagen.url, alt: article.imagen.texto }] : undefined;

  return {
    // Sin " | Proscom": Google ya muestra el nombre del sitio y así el título no se corta
    title: { absolute: title },
    description,
    alternates: { canonical: articleUrl(article) },
    openGraph: {
      title: article.titulo,
      description,
      url: articleUrl(article),
      siteName: siteConfig.name,
      locale: "es_CL",
      type: "article",
      publishedTime: article.publicado ?? undefined,
      modifiedTime: article.actualizado,
      authors: [siteConfig.url],
      images,
    },
    twitter: { card: "summary_large_image", title: article.titulo, description, images },
  };
}

export function getBlogSchema(articles: Article[]) {
  return [
    {
      "@context": "https://schema.org",
      ...blog,
      description: BLOG_DESCRIPTION,
      inLanguage: "es-CL",
      publisher: organization,
      blogPost: articles.map((a) => ({
        "@type": "BlogPosting",
        headline: a.titulo,
        url: articleUrl(a),
        datePublished: a.publicado ?? undefined,
        dateModified: a.actualizado,
        image: a.imagen?.url,
        author: organization,
      })),
    },
    getBreadcrumbSchema([
      { name: "Inicio", item: siteConfig.url },
      { name: "Blog", item: `${siteConfig.url}/blog` },
    ]),
  ];
}

export function getArticleSchema(article: Article) {
  const url = articleUrl(article);
  return [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#articulo`,
      headline: article.titulo,
      description: article.descripcionGoogle || article.resumen,
      datePublished: article.publicado ?? undefined,
      dateModified: article.actualizado,
      inLanguage: "es-CL",
      timeRequired: `PT${article.minutos}M`,
      author: organization,
      publisher: organization,
      mainEntityOfPage: url,
      isPartOf: blog,
      image: article.imagen?.url,
    },
    getBreadcrumbSchema([
      { name: "Inicio", item: siteConfig.url },
      { name: "Blog", item: `${siteConfig.url}/blog` },
      { name: article.titulo, item: url },
    ]),
  ];
}
