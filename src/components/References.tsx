import type { Locale } from "@/i18n/config";
import { features, site } from "@/config/site";
import { trust } from "@/i18n/trust";
import { checkEmbeddable, type EmbedState } from "@/lib/embed-check";
import { Ph } from "./Placeholder";
import { ReferenceGrid } from "./ReferenceGrid";

const ext = "inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 px-4 text-sm font-medium text-ink transition hover:border-white/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-blue";

export async function References({ lang }: { lang: Locale }) {
  const t = trust[lang];
  const host = new URL(site.url).host;
  const embedMap: Record<string, EmbedState> = Object.fromEntries(
    await Promise.all(t.refs.map(async (r) => [r.id, r.embed === false ? "no" : await checkEmbeddable(r.url, host)] as const)),
  );
  return (
    <section id="references" aria-labelledby="ref-title" className="relative scroll-mt-16 border-t border-white/[0.06] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-neon-green">{t.eyebrow}</p>
        <h2 id="ref-title" className="mt-3 max-w-xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{t.title}</h2>
        <p className="mt-4 max-w-2xl text-pretty text-ink-muted">{t.lead}</p>

        <ReferenceGrid refs={t.refs} lang={lang} labels={t.labels} embedMap={embedMap} />

        {t.quote ? (
          <figure className="mt-6 rounded-2xl border border-white/10 bg-space-900/40 p-6">
            <figcaption className="font-mono text-[11px] uppercase tracking-wider text-ink-faint">{t.labels.quote}</figcaption>
            <blockquote className="mt-2 text-lg text-ink"><Ph>{t.quote}</Ph></blockquote>
          </figure>
        ) : null}

        {/* Vorübergehend ausgeblendet: in src/config/site.ts bei features.teamSection auf true setzen. */}
        {features.teamSection ? (
          <div className="relative mt-6 grid gap-6 overflow-hidden rounded-2xl border border-neon-green/30 bg-space-900/60 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-wider text-neon-green">{t.team.eyebrow}</p>
              <h3 className="mt-2 text-balance text-2xl font-semibold tracking-tight">{t.team.title}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted">{t.team.text}</p>
              <p className="mt-3 text-sm text-ink-muted"><Ph>{t.team.note}</Ph></p>
            </div>
            <div className="min-w-0">
              <ul className="space-y-2 text-sm text-ink-muted">
                {t.team.points.map((p) => (
                  <li key={p} className="flex gap-2"><span aria-hidden="true" className="text-neon-green">✓</span>{p}</li>
                ))}
              </ul>
              <a href={t.team.url} target="_blank" rel="noopener noreferrer" className={`${ext} mt-5`}>
                {t.team.visit} <span className="font-mono text-xs text-ink-muted">{t.team.host}</span>
                <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in new tab)</span>
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
