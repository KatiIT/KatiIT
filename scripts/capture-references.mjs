/**
 * Erzeugt die lokalen Vorschaubilder der Referenzen:
 *   public/references/<id>.jpg      Startseite oben (1280x800): Karte und große Ansicht der Detailseite
 *   public/references/<id>-<n>.jpg  bis zu 4 weitere Ausschnitte der Seite: Galerie der Detailseite
 *   public/references/<id>.json     Bildunterschriften (aus den Überschriften der Seite)
 * und schreibt src/data/covers.ts neu.
 *
 * Einmalig auf Ihrem Rechner:
 *   npm i --no-save playwright && npx playwright install chromium
 * Dann (im Projektordner):
 *   node scripts/capture-references.mjs               alle Projekte
 *   node scripts/capture-references.mjs nasim-laser   nur diese ID(s)
 *   node scripts/capture-references.mjs --list        nur die gefundenen Projekte anzeigen
 *
 * Auf GitHub läuft das Skript beim Deployment automatisch (.github/workflows/ci.yml).
 * Cookie-Banner der Kundenseiten werden nach Möglichkeit ausgeblendet. Einzelne Bilder können Sie
 * jederzeit durch eigene JPGs mit gleichem Namen ersetzen.
 */
import { readFile, readdir, writeFile, mkdir, rm } from "node:fs/promises";

const OUT = "public/references";
const W = 1280;
const H = 800;
const SLICES = 4;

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
const todo = custom.length && !only.length ? custom : [...projects.filter((p) => !only.length || only.includes(p.id)), ...custom];

const { chromium } = await import("playwright");
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const ctx = await browser.newContext({ viewport: { width: W, height: H }, locale: "en-US", reducedMotion: "reduce" });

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

    // alte Bilder dieses Projekts entfernen
    for (const f of await readdir(OUT)) if (f === `${id}-full.jpg` || new RegExp(`^${id}-\\d+\\.jpg$`).test(f)) await rm(`${OUT}/${f}`);

    await page.screenshot({ path: `${OUT}/${id}.jpg`, type: "jpeg", quality: 80 });

    const total = await page.evaluate(() => Math.max(document.documentElement.scrollHeight, document.body.scrollHeight));
    const shots = [];
    for (let i = 1; i <= SLICES; i++) {
      const y = i * H;
      if (y + H > total) break; // nur vollständige Ausschnitte
      await page.screenshot({ path: `${OUT}/${id}-${i}.jpg`, type: "jpeg", quality: 72, fullPage: true, clip: { x: 0, y, width: W, height: H } });
      const caption = await page.evaluate(
        ({ y, H }) => {
          for (const el of document.querySelectorAll("h1, h2, h3")) {
            const r = el.getBoundingClientRect();
            const top = r.top + window.scrollY;
            const text = (el.textContent || "").replace(/\s+/g, " ").trim();
            if (r.height > 0 && top >= y - 20 && top <= y + H * 0.8 && text.length >= 4 && text.length <= 90) return text;
          }
          return "";
        },
        { y, H },
      );
      shots.push({ caption });
    }
    await writeFile(`${OUT}/${id}.json`, JSON.stringify({ shots }, null, 2));
    console.log("✓", id, `${total}px, ${shots.length} Ausschnitte`);
  } catch (e) {
    console.log("✗", id, String(e.message).split("\n")[0]);
  } finally {
    await page.close();
  }
}
await browser.close();

// Manifest aus den vorhandenen Dateien neu schreiben
const files = await readdir(OUT);
const entries = [];
for (const f of files.filter((f) => f.endsWith(".json")).sort()) {
  const id = f.slice(0, -5);
  if (!files.includes(`${id}.jpg`)) continue;
  const { shots = [] } = JSON.parse(await readFile(`${OUT}/${f}`, "utf8"));
  const existing = shots.filter((_, i) => files.includes(`${id}-${i + 1}.jpg`));
  entries.push(`  ${JSON.stringify(id)}: { shots: ${JSON.stringify(existing)} },`);
}
await writeFile(
  "src/data/covers.ts",
  `/**\n * Lokale Vorschaubilder der Referenzen (public/references):\n *   <id>.jpg        Startseite oben (Karte + Hero der Detailseite)\n *   <id>-<n>.jpg    weitere Ausschnitte (Galerie), n = 1…shots.length\n * Wird von scripts/capture-references.mjs automatisch neu geschrieben.\n */\nexport type Cover = { shots: { caption: string }[] };\nexport const covers: Record<string, Cover> = {\n${entries.join("\n")}\n};\n`,
);
console.log(`\nsrc/data/covers.ts aktualisiert (${entries.length} Projekte).`);
