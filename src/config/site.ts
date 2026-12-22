/** Datos fijos del sitio. Contacto, dirección y redes se editan en el panel: ver getSite() en lib/content.ts */
export const siteConfig = {
  name: "Proscom",
  legalName: "PROSCOM SPA",
  slogan: "Soluciones de control y gestión",
  headline: "Tu negocio ordenado, vendiendo más",
  description:
    "Ayudamos a negocios y organizaciones de Chile a vender más y ordenarse: páginas web, tiendas online, cobros con tarjeta y sistemas de ventas, stock y caja. Te explicamos todo en simple.",
  url: "https://www.proscom.cl",
  founderExperienceYears: "15+",
  navigation: [
    { name: "Inicio", href: "/" },
    { name: "Servicios", href: "/servicios" },
    { name: "Sistemas listos", href: "/soluciones" },
    { name: "Casos de éxito", href: "/proyectos" },
    { name: "Blog", href: "/blog" },
    { name: "Nosotros", href: "/nosotros" },
    { name: "Contacto", href: "/contacto" },
  ],
};

export type SiteConfig = typeof siteConfig;
