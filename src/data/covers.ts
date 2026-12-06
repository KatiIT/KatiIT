/**
 * Welche Referenzen ein lokales Vorschaubild haben (public/references/<id>.jpg, optional <id>-full.jpg).
 * Wird von scripts/capture-references.mjs automatisch neu geschrieben.
 */
export const covers: Record<string, { full: boolean }> = {};
