import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";
import { hasPanel, panelBody, panelFetch, panelJson, PANEL_CACHE, PANEL_TAG } from "@/lib/panel";

/** Artículos del blog. Se escriben en el panel (proyecto proscom-panel) y se leen por su API. */

const articleSchema = z.object({
  slug: z.string(),
  titulo: z.string(),
  resumen: z.string(),
  /** Textos propios para Google; si están vacíos se usan el título y el resumen */
  tituloGoogle: z.string().nullish(),
  descripcionGoogle: z.string().nullish(),
  /** HTML ya saneado por el panel */
  html: z.string(),
  minutos: z.number(),
  imagen: z.object({ url: z.string(), texto: z.string() }).nullable(),
  servicio: z.object({ ruta: z.string(), nombre: z.string() }).nullable(),
  publicado: z.string().nullish(),
  actualizado: z.string(),
});

export type Article = z.infer<typeof articleSchema>;

/** Artículos publicados, del más nuevo al más antiguo. */
export async function getArticles(): Promise<Article[]> {
  "use cache";
  cacheTag(PANEL_TAG);
  cacheLife(PANEL_CACHE);

  if (!hasPanel()) return [];

  try {
    return z.object({ articulos: z.array(articleSchema) }).parse(await panelJson("articulos")).articulos;
  } catch (err) {
    if (process.env.NODE_ENV !== "development") throw err;
    // Al programar la web no hace falta tener el panel encendido
    cacheLife("seconds");
    console.warn("Panel apagado: el blog se muestra sin artículos.");
    return [];
  }
}

const ARTICLES_PER_PAGE = 12;

export const blogPagePath = (page: number) => (page === 1 ? "/blog" : `/blog/pagina/${page}`);

export async function getArticlesPage(page: number) {
  const all = await getArticles();
  return {
    articles: all.slice((page - 1) * ARTICLES_PER_PAGE, page * ARTICLES_PER_PAGE),
    page,
    totalPages: Math.max(1, Math.ceil(all.length / ARTICLES_PER_PAGE)),
  };
}

/** Otros artículos para seguir leyendo: primero los del mismo servicio, después los más nuevos. */
export async function getRelatedArticles(article: Article): Promise<Article[]> {
  const others = (await getArticles()).filter((a) => a.slug !== article.slug);
  const sameService = (a: Article) => Boolean(article.servicio) && a.servicio?.ruta === article.servicio?.ruta;
  return [...others.filter(sameService), ...others.filter((a) => !sameService(a))].slice(0, 3);
}

export async function getArticle(slug: string): Promise<Article | undefined> {
  return (await getArticles()).find((a) => a.slug === slug);
}

/** Lo último guardado de un artículo, aunque sea borrador. Sin copia. */
export async function getArticlePreview(token: string): Promise<Article | undefined> {
  if (!hasPanel() || !/^[A-Za-z0-9]{40}$/.test(token)) return undefined;
  const res = await panelFetch(`vista-previa/${token}`);
  if (res.status === 404) return undefined;
  if (!res.ok) throw new Error(`El panel respondió ${res.status}`);
  return articleSchema.parse(await panelBody(res));
}
