/** layout.tsx agrega " | Proscom" a cada título: se quita si ya viene escrito desde el panel. */
export const withoutBrand = (title: string) => title.replace(/\s*[|\-–—]\s*Proscom\s*$/i, "");
