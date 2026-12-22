import type { ContentInput } from "@/lib/content";
import data from "./initial-content.json";

/**
 * Contenido de la web antes de tener panel. Solo se usa si PANEL_URL está vacío
 * o, al programar, si el panel está apagado. Para cambiar textos hay que usar el panel.
 */
export const initialContent: ContentInput = data;
