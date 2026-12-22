import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { after } from "next/server";
import { z } from "zod";
import { PANEL_TAG } from "@/lib/panel";

const bodySchema = z.object({
  rutas: z.array(z.string().regex(/^\/[a-z0-9/-]*$/)).max(10),
});

const hash = (value: string) => createHash("sha256").update(value).digest();

/** El panel llama aquí cuando cambia algo visible en la web. */
export async function POST(req: Request) {
  const secret = process.env.PANEL_SECRET;
  const sent = req.headers.get("authorization") ?? "";
  if (!secret || !timingSafeEqual(hash(sent), hash(`Bearer ${secret}`))) {
    return Response.json({ ok: false }, { status: 401 });
  }

  const body = bodySchema.safeParse(await req.json().catch(() => null));
  if (!body.success) return Response.json({ ok: false }, { status: 400 });

  // "max" sigue mostrando la copia anterior mientras se prepara la nueva: si el
  // panel falla en ese momento, la página no se cae.
  revalidateTag(PANEL_TAG, "max");

  // Visita las páginas para que la copia nueva quede lista sin esperar a un cliente
  const { origin } = new URL(req.url);
  after(() =>
    Promise.allSettled(
      body.data.rutas.map((path) => fetch(origin + path, { cache: "no-store" }))
    )
  );

  return Response.json({ ok: true });
}
