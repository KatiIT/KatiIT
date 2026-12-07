import Link from "next/link";
import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import type { RefLabels, Reference } from "@/i18n/trust";
import { BrowserShot } from "./BrowserShot";
import { RefFlag } from "./RefFlag";
import { ReferenceCard, initials } from "./ReferenceCard";

type Props = { r: Reference; prev: Reference; next: Reference; related: Reference[]; lang: Locale; labels: RefLabels };

export function ReferenceDetail({ r, prev, next, related, lang, labels }: Props) {
  const rows = ([[labels.role, r.role], [labels.result, r.result], [labels.tech, r.tech]] as const).filter(([, v]) => v);
  const vars = { ["--accent" as string]: r.accent } as CSSProperties;
  const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-blue";

  return (
    <article style={vars} className="relative pb-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] opacity-40" style={{ background: `radial-gradient(60% 100% at 70% 0%, ${r.accent}40, transparent 70%)` }} />

      <section className="relative mx-auto max-w-7xl px-4 pb-10 pt-28 sm:px-6 sm:pt-32">
        <nav aria-label={labels.breadcrumb} className="mb-8 flex flex-wrap items-center gap-2 text-xs text-ink-faint">
          <Link href={`/${lang}`} className={`rounded-sm hover:text-ink ${focus}`}>{labels.home}</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/${lang}#references`} className={`rounded-sm hover:text-ink ${focus}`}>{labels.allRefs}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="truncate text-ink-muted">{r.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-2xl bg-white/95 text-lg font-semibold shadow-lg ring-1 ring-black/5" style={{ color: r.accent }}>{initials(r.name)}</span>
              <p className="sv-accent rounded-full border border-current/30 px-3 py-1 font-mono text-[11px] uppercase tracking-wider">{r.kind}</p>
              <p className={`rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${r.origin === "self" ? "border-neon-green/40 text-neon-green" : "border-white/15 text-ink-muted"}`}>{labels.origin[r.origin]}</p>
            </div>
            <h1 className="mt-6 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">{r.name}</h1>
            <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-ink-muted sm:text-lg">{r.summary}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={r.url} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold text-space-950 transition hover:opacity-90 ${focus}`} style={{ background: r.accent }}>
                {labels.visit} <span aria-hidden="true">↗</span><span className="sr-only">(opens in new tab)</span>
              </a>
              <Link href={`/${lang}/audit`} className={`inline-flex min-h-11 items-center rounded-lg border border-white/15 px-5 text-sm font-medium text-ink transition hover:border-white/35 ${focus}`}>{labels.ask}</Link>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <dl className="divide-y divide-white/[0.06] rounded-3xl border border-white/10 bg-space-900/60 p-6 text-sm">
              <div className="flex items-center justify-between gap-4 py-3 first:pt-0"><dt className="text-ink-faint">{labels.client}</dt><dd className="text-right text-ink">{r.name}</dd></div>
              <div className="flex items-center justify-between gap-4 py-3"><dt className="text-ink-faint">{labels.field}</dt><dd className="text-right text-ink">{r.kind}</dd></div>
              {(r.country || r.region) && (
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-ink-faint">{labels.country}</dt>
                  <dd className="flex items-center gap-2 text-right text-ink">{r.country && <RefFlag country={r.country} label={labels.countries[r.country]} />}{r.region || labels.countries[r.country!]}</dd>
                </div>
              )}
              <div className="flex items-center justify-between gap-4 py-3"><dt className="text-ink-faint">{labels.implementation}</dt><dd className="text-right text-ink">{labels.origin[r.origin]}</dd></div>
              <div className="pt-4 last:pb-0">
                <dt className="mb-3 text-ink-faint">{labels.services}</dt>
                <dd className="flex flex-wrap gap-1.5">{r.services.map((s) => <span key={s} className="rounded-full border border-white/15 px-3 py-1 text-xs text-ink-muted">{s}</span>)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-x-10 -top-20 h-60 opacity-40 blur-[90px]" style={{ background: `radial-gradient(closest-side, ${r.accent}, transparent)` }} />
          <div className="relative">
            <BrowserShot src={r.cover ? `/references/${r.id}.jpg` : null} host={r.host} accent={r.accent} alt={`${labels.frameLabel} ${r.name}`} priority />
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <h2 className="text-2xl font-semibold tracking-tight">{labels.about}</h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-ink-muted">{r.summary}</p>
            {rows.length > 0 && (
              <dl className="mt-8 space-y-5 border-t border-white/10 pt-6">
                {rows.map(([k, v]) => (
                  <div key={k} className="grid gap-1 sm:grid-cols-[8rem_1fr]">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-ink-faint">{k}</dt>
                    <dd className="text-ink-muted">{v}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-space-900/60 p-7">
              <h2 className="text-base font-semibold">{labels.whatWeDid}</h2>
              <ul className="mt-5 space-y-3.5">
                {r.services.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted"><span aria-hidden="true" className="sv-accent mt-0.5">✓</span>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {r.cover && r.cover.shots.length > 0 && (
        <section aria-labelledby="gallery-title" className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
          <h2 id="gallery-title" className="text-2xl font-semibold tracking-tight">{labels.gallery}</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2">
            {r.cover.shots.map((s, i) => (
              <li key={i} className="min-w-0">
                <figure className="overflow-hidden rounded-2xl border border-white/10 bg-space-900/40 sm:last:odd:col-span-2">
                  <div className="p-5 sm:p-8" style={{ background: `radial-gradient(100% 80% at 50% 0%, ${r.accent}30, transparent 70%)` }}>
                    <BrowserShot src={`/references/${r.id}-${i + 1}.jpg`} host={r.host} accent={r.accent} alt={s.caption || `${labels.frameLabel} ${r.name}`} variant="compact" />
                  </div>
                  {s.caption && <figcaption className="bg-space-900/60 px-4 py-3 text-xs text-ink-faint" dir="auto">{s.caption}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label={labels.related} className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <Link href={`/${lang}/references/${prev.id}`} className={`group rounded-2xl border border-white/10 p-6 transition hover:-translate-y-0.5 hover:border-white/25 ${focus}`}>
            <span className="text-xs text-ink-faint"><span aria-hidden="true">← </span>{labels.prev}</span>
            <span className="mt-2 block text-base text-ink">{prev.name}</span>
          </Link>
          <Link href={`/${lang}/references/${next.id}`} className={`group rounded-2xl border border-white/10 p-6 text-right transition hover:-translate-y-0.5 hover:border-white/25 ${focus}`}>
            <span className="text-xs text-ink-faint">{labels.next}<span aria-hidden="true"> →</span></span>
            <span className="mt-2 block text-base text-ink">{next.name}</span>
          </Link>
        </div>
      </nav>

      <section aria-labelledby="related-title" className="mx-auto max-w-7xl px-4 pt-20 sm:px-6">
        <h2 id="related-title" className="text-2xl font-semibold tracking-tight">{labels.related}</h2>
        <p className="mt-2 text-ink-muted">{labels.relatedLead}</p>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((x) => (<li key={x.id} className="min-w-0"><ReferenceCard r={x} lang={lang} labels={labels} /></li>))}
        </ul>
      </section>
    </article>
  );
}
