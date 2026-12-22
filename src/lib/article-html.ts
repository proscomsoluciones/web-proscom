import { getImageProps } from "next/image";

const attribute = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1] ?? "";
const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/**
 * Las fotos dentro del texto se entregan en varios tamaños y formatos livianos, igual que con <Image>.
 * El recorte horizontal (16:9) está en .article-body img, en globals.css.
 */
export function withResponsiveImages(html: string): string {
  return html.replace(/<img\b[^>]*>/g, (tag) => {
    const src = attribute(tag, "src").replace(/&amp;/g, "&");
    const alt = attribute(tag, "alt"); // ya viene escapado

    // Una imagen pegada desde otro sitio se deja con su dirección original
    if (!process.env.PANEL_URL || !src.startsWith(`${process.env.PANEL_URL}/storage/`)) {
      return `<img src="${escape(src)}" alt="${alt}" loading="lazy" decoding="async">`;
    }

    const { props } = getImageProps({
      src,
      alt: "",
      width: 1536,
      height: 864,
      sizes: "(max-width: 768px) 100vw, 720px",
    });
    return `<img src="${escape(props.src)}" srcset="${escape(props.srcSet ?? "")}" sizes="${props.sizes}" alt="${alt}" loading="lazy" decoding="async">`;
  });
}
