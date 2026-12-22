import { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { learnTopics } from "@/data/learn";
import { getContent } from "@/lib/content";
import { blogPagePath, getArticles, getArticlesPage } from "@/lib/articles";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteConfig.url;

  const { services, solutions, projects } = await getContent();

  // Artículos: si el panel no responde, el resto del sitemap se entrega igual.
  // Va antes de cualquier new Date(), que corta la parte que Next puede preparar al compilar.
  const articles = await getArticles().catch((err) => {
    console.error("Sitemap sin artículos:", err);
    return [];
  });

  const { totalPages } = await getArticlesPage(1).catch(() => ({ totalPages: 1 }));

  // Static core routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/servicios`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/soluciones`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/proyectos`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/nosotros`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contacto`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ley-proteccion-datos-chile`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/herramientas/creador-de-marcos`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.75,
    },
  ];

  // Dynamic services routes
  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${baseUrl}/servicios/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  // Dynamic solutions routes
  const solutionRoutes: MetadataRoute.Sitemap = solutions.map((sol) => ({
    url: `${baseUrl}/soluciones/${sol.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  // Dynamic projects routes (authorized only)
  const projectRoutes: MetadataRoute.Sitemap = projects.map((proj) => ({
      url: `${baseUrl}/proyectos/${proj.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.75,
    }));

  // Centro de aprendizaje
  const learnRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/aprende`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    ...learnTopics.map((t) => ({
      url: `${baseUrl}/aprende/${t.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  // Blog
  const blogRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/blog`, lastModified: articles[0]?.actualizado, changeFrequency: "weekly", priority: 0.8 },
    ...Array.from({ length: totalPages - 1 }, (_, i) => ({
      url: `${baseUrl}${blogPagePath(i + 2)}`,
      lastModified: articles[0]?.actualizado,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
    ...articles.map((a) => ({
      url: `${baseUrl}/blog/${a.slug}`,
      lastModified: a.actualizado,
      images: a.imagen ? [a.imagen.url.replace(/&/g, "&amp;")] : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];

  return [...staticRoutes, ...serviceRoutes, ...solutionRoutes, ...projectRoutes, ...learnRoutes, ...blogRoutes];
}
