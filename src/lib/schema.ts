import { siteConfig } from "@/config/site";
import type { Site } from "@/lib/content";

export function getOrganizationSchema(site: Site) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/brand/logotipo.png`,
    image: `${siteConfig.url}/images/hero/header-hero.png`,
    description: siteConfig.description,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address,
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: "CL",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -33.4018,
      longitude: -70.5756,
    },
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Región Metropolitana",
      },
      {
        "@type": "AdministrativeArea",
        name: "Región de Valparaíso",
      },
      {
        "@type": "Country",
        name: "Chile",
      },
    ],
    priceRange: "$$",
    sameAs: [site.linkedin, site.instagram].filter(Boolean),
    knowsAbout: [
      "Páginas web para negocios",
      "Tiendas online",
      "Sistemas de ventas, stock y caja",
      "Cobros con tarjeta y link de pago",
      "Sistemas a medida",
      "Aplicaciones móviles",
      "Soporte y mantenimiento",
    ],
  };
}

export function getBreadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };
}

export function getFaqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getServiceSchema(service: {
  title: string;
  description: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.title,
    provider: {
      "@type": "ProfessionalService",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    description: service.description,
    areaServed: {
      "@type": "Country",
      name: "Chile",
    },
    url: `${siteConfig.url}/servicios/${service.slug}`,
  };
}
