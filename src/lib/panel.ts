/** Conexión con el panel (proyecto proscom-panel), donde se edita el contenido de la web. */

export const PANEL_TAG = "panel";

/** La copia se renueva cuando el panel avisa (/api/revalidar) y, por si el aviso falla, cada una hora. */
export const PANEL_CACHE = { stale: 300, revalidate: 3600, expire: 31_536_000 };

export const hasPanel = () => Boolean(process.env.PANEL_URL);

export function panelFetch(path: string) {
  return fetch(`${process.env.PANEL_URL}/api/${path}`, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(10_000),
  });
}

const LOCAL_HOST = String.raw`http:\\?/\\?/(?:localhost|127\.0\.0\.1)(?::\d+)?`;

/**
 * En el computador, el panel puede abrirse en localhost o 127.0.0.1 y en cualquier puerto.
 * Sus fotos se piden siempre a PANEL_URL, la única dirección que acepta next/image.
 */
export async function panelBody(res: Response): Promise<unknown> {
  const body = await res.text();
  const panelUrl = process.env.PANEL_URL ?? "";
  if (!new RegExp(`^${LOCAL_HOST}$`).test(panelUrl)) return JSON.parse(body);
  return JSON.parse(body.replace(new RegExp(`${LOCAL_HOST}(\\\\?/storage\\\\?/)`, "g"), `${panelUrl}$1`));
}

/** Lanza un error si el panel falla: así Next conserva la copia anterior en vez de reemplazarla. */
export async function panelJson(path: string): Promise<unknown> {
  const res = await panelFetch(path);
  if (!res.ok) throw new Error(`El panel respondió ${res.status} en ${path}`);
  return panelBody(res);
}
