import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";
import { hasPanel, panelJson, PANEL_CACHE, PANEL_TAG } from "@/lib/panel";
import { initialContent } from "@/data/initial-content";

// Un campo vacío en el panel nunca debe botar la web: llega como texto o lista vacía.
const text = z.string().nullish().transform((v) => v ?? "");
const texts = z.array(z.string()).nullish().transform((v) => v ?? []);
const list = <T extends z.ZodType>(item: T) => z.array(item).nullish().transform((v) => v ?? []);
const faqs = list(z.object({ question: text, answer: text }));

const seo = { slug: z.string(), metaTitle: text, metaDescription: text, shortDescription: text };

const storySchema = z.object({
  enabled: z.boolean(),
  order: z.coerce.number().default(0),
  icon: text,
  sector: text,
  title: text,
  before: text,
  after: text,
  highlights: texts,
});

const projectSchema = z.object({
  ...seo,
  name: z.string(),
  category: text,
  clientOrSector: text,
  isClientProject: z.boolean().nullish().transform(Boolean),
  detailedDescription: text,
  problem: text,
  solution: text,
  features: texts,
  technologies: texts,
  image: z.string(),
  publicUrl: text,
  playStoreUrl: text,
  status: text,
  story: storySchema.partial().nullish(),
});

const serviceSchema = z.object({
  ...seo,
  title: z.string(),
  longDescription: text,
  iconName: text,
  problemsSolved: texts,
  benefits: texts,
  features: texts,
  targetCompanies: texts,
  methodology: list(z.object({ title: text, description: text })),
  faqs,
  relatedProjectSlugs: texts,
  guides: list(z.object({ slug: text, label: text })),
});

const solutionSchema = z.object({
  ...seo,
  name: z.string(),
  tagline: text,
  detailedDescription: text,
  targetAudience: texts,
  problemsSolved: texts,
  confirmedFeatures: texts,
  benefits: texts,
  commercialStatus: text,
  commercialModel: text,
  faqs,
  image: z.string(),
});

const contentSchema = z.object({
  site: z.object({
    phone: z.string(),
    email: z.string(),
    whatsappMessage: text,
    address: text,
    city: text,
    region: text,
    coverage: text,
    linkedin: text,
    instagram: text,
  }),
  home: z.object({
    hero: z.object({ eyebrow: text, title: text, highlight: text, text }),
    stats: list(z.object({ value: text, label: text })),
    clients: list(z.object({ src: z.string(), name: text })),
    pillars: list(
      z.object({ icon: text, title: text, question: text, services: list(z.object({ label: text, href: z.string() })) })
    ),
    steps: list(z.object({ title: text, description: text, result: text })),
    testimonials: list(z.object({ quote: text, name: text, role: text, service: text, href: z.string() })),
    reasons: list(z.object({ icon: text, title: text, text })),
    faqs,
  }),
  methodology: list(z.object({ title: text, subtitle: text, description: text })),
  projects: z.array(projectSchema),
  services: z.array(serviceSchema),
  solutions: z.array(solutionSchema),
});

export type ContentInput = z.input<typeof contentSchema>;
export type Content = z.output<typeof contentSchema>;
export type Project = Content["projects"][number];
export type Service = Content["services"][number];
export type Solution = Content["solutions"][number];

/** Todo el contenido editable, salvo los artículos del blog. Sin panel se usa la copia inicial del código. */
export async function getContent(): Promise<Content> {
  "use cache";
  cacheTag(PANEL_TAG);
  cacheLife(PANEL_CACHE);

  if (!hasPanel()) return contentSchema.parse(initialContent);

  try {
    return contentSchema.parse(await panelJson("contenido"));
  } catch (err) {
    if (process.env.NODE_ENV !== "development") throw err;
    cacheLife("seconds");
    console.warn("Panel apagado: la web muestra el contenido inicial.");
    return contentSchema.parse(initialContent);
  }
}

/** Datos de contacto, con el teléfono listo para enlaces tel: y wa.me */
export async function getSite() {
  const { site } = await getContent();
  const phoneRaw = site.phone.replace(/\D/g, "");
  return {
    ...site,
    phoneRaw,
    whatsappUrl: `https://wa.me/${phoneRaw}`,
    fullAddress: [site.address, site.city, site.region].filter(Boolean).join(", "),
  };
}

export type Site = Awaited<ReturnType<typeof getSite>>;

/** Casos que se cuentan como antes / ahora en la portada */
export async function getStories() {
  const { projects } = await getContent();
  return projects
    .flatMap(({ slug, image, story }) => (story?.enabled ? [{ ...storySchema.parse(story), slug, image }] : []))
    .sort((a, b) => a.order - b.order);
}

export type Story = Awaited<ReturnType<typeof getStories>>[number];

/** Rutas para generateStaticParams. Next exige al menos una: si no hay, se entrega una que responde 404. */
export const slugParams = (items: { slug: string }[]) =>
  items.length > 0 ? items.map(({ slug }) => ({ slug })) : [{ slug: "_vacio" }];
