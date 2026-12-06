/**
 * Erzeugt die lokalen Vorschaubilder der Referenzen:
 *   public/references/<id>.jpg        Startseite oben (1280x800), für die Karten
 *   public/references/<id>-full.jpg   Startseite ganz (max. 5000 px hoch), für die Detailseite
 * und schreibt src/data/covers.ts neu (Liste der vorhandenen Bilder).
 *
 * Einmalig auf Ihrem Rechner:
 *   npm i --no-save playwright && npx playwright install chromium
 * Dann (im Projektordner):
 *   node scripts/capture-references.mjs               alle Projekte
 *   node scripts/capture-references.mjs nasim-laser   nur diese ID(s)
 *   node scripts/capture-references.mjs --list        nur die gefundenen Projekte anzeigen
 *
 * Hinweis: Cookie-Banner der Kundenseiten werden nach Möglichkeit ausgeblendet. Prüfen Sie die Bilder
 * kurz; ein einzelnes Bild können Sie jederzeit durch ein eigenes JPG (gleicher Name) ersetzen.
 */
import { readFile, readdir, writeFile, mkdir } from "node:fs/promises";

const OUT = "public/references";
const MAX_HEIGHT = 5000;

const src = await readFile("src/data/references.ts", "utf8");
const projects = [...src.matchAll(/id:\s*"([^"]+)"[^}]*?url:\s*"([^"]+)"/g)].map((m) => ({ id: m[1], url: m[2] }));

const args = process.argv.slice(2);
if (args.includes("--list")) {
  projects.forEach((p) => console.log(p.id.padEnd(28), p.url));
  process.exit(0);
}
// id=url ermöglicht eigene Test-URLs
const custom = args.filter((a) => a.includes("=")).map((a) => ({ id: a.split("=")[0], url: a.slice(a.indexOf("=") + 1) }));
const only = args.filter((a) => !a.startsWith("-") && !a.includes("="));
const todo = [...projects.filter((p) => !only.length || only.includes(p.id)), ...custom];

const { chromium } = await import("playwright");
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, locale: "en-US", reducedMotion: "reduce" });

const hideBanners = `
  [id*="cookie" i], [class*="cookie" i], [id*="consent" i], [class*="consent" i],
  [id*="gdpr" i], [class*="gdpr" i], [aria-label*="cookie" i], #onetrust-consent-sdk, .cmplz-cookiebanner,
  [class*="chat-widget" i], [id*="chat-widget" i] { display: none !important; }
`;

for (const { id, url } of todo) {
  const page = await ctx.newPage();
  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
    await page.addStyleTag({ content: hideBanners });
    // Lazy-Inhalte und Einblend-Animationen auslösen
    await page.evaluate(async () => {
      const h = document.documentElement.scrollHeight;
      for (let y = 0; y < Math.min(h, 6000); y += 500) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 150));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(1200);

    await page.screenshot({ path: `${OUT}/${id}.jpg`, type: "jpeg", quality: 80 });
    const height = Math.min(await page.evaluate(() => document.documentElement.scrollHeight), MAX_HEIGHT);
    await page.screenshot({ path: `${OUT}/${id}-full.jpg`, type: "jpeg", quality: 70, fullPage: true, clip: { x: 0, y: 0, width: 1280, height } });
    console.log("✓", id, `${height}px`);
  } catch (e) {
    console.log("✗", id, String(e.message).split("\n")[0]);
  } finally {
    await page.close();
  }
}
await browser.close();

// Manifest aus den vorhandenen Dateien neu schreiben
const files = await readdir(OUT);
const ids = files.filter((f) => f.endsWith(".jpg") && !f.endsWith("-full.jpg")).map((f) => f.slice(0, -4)).sort();
const body = ids.map((id) => `  "${id}": { full: ${files.includes(`${id}-full.jpg`)} },`).join("\n");
await writeFile(
  "src/data/covers.ts",
  `/**\n * Welche Referenzen ein lokales Vorschaubild haben (public/references/<id>.jpg, optional <id>-full.jpg).\n * Wird von scripts/capture-references.mjs automatisch neu geschrieben.\n */\nexport const covers: Record<string, { full: boolean }> = {\n${body}\n};\n`,
);
console.log(`\nsrc/data/covers.ts aktualisiert (${ids.length} Bilder).`);
