/**
 * Lokale Vorschaubilder der Referenzen (public/references):
 *   <id>.jpg        Startseite oben (Karte + Hero der Detailseite)
 *   <id>-<n>.jpg    weitere Ausschnitte (Galerie), n = 1…shots.length
 * Wird von scripts/capture-references.mjs automatisch neu geschrieben.
 */
export type Cover = { shots: { caption: string }[] };
export const covers: Record<string, Cover> = {};
