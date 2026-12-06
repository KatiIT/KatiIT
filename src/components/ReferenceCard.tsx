import Link from "next/link";
import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/config";
import type { RefLabels, Reference } from "@/i18n/trust";
import { RefFlag } from "./RefFlag";

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((w) => /[A-Za-z0-9]/.test(w[0] ?? ""))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

/**
 * Kartenkopf: lokales Vorschaubild der Startseite (kein Fremdserver, kein Scrollen im Bild).
 * Ohne Bild erscheint ein stilisiertes Browserfenster in der Akzentfarbe.
 */
function Cover({ r }: { r: Reference }) {
  const bg: CSSProperties = {
    background: `radial-gradient(120% 90% at 15% 0%, ${r.accent}66, transparent 60%), linear-gradient(135deg, ${r.accent}33, #05070d 70%)`,
  };
  return (
    <div className="relative aspect-[16/10] overflow-hidden" style={bg} aria-hidden="true">
      {r.cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/references/${r.id}.jpg`}
          alt=""
          width={1280}
          height={800}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
        />
      ) : (
        <>
          <div className="absolute inset-0 opacity-[0.18] [background-image:linear-gradient(rgba(255,255,255,.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.35)_1px,transparent_1px)] [background-size:28px_28px]" />
          <div className="absolute inset-x-6 bottom-0 top-8 overflow-hidden rounded-t-xl border border-b-0 border-white/20 bg-space-950/75 shadow-2xl backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-1.5">
            <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
              <span className="flex gap-1"><i className="h-1.5 w-1.5 rounded-full bg-white/25" /><i className="h-1.5 w-1.5 rounded-full bg-white/25" /><i className="h-1.5 w-1.5 rounded-full bg-white/25" /></span>
              <span className="min-w-0 flex-1 truncate rounded bg-white/[0.07] px-2 py-0.5 text-center font-mono text-[10px] text-ink-faint">{r.host}</span>
            </div>
            <div className="space-y-2 p-4">
              <div className="h-2 w-2/5 rounded-full" style={{ background: `${r.accent}cc` }} />
              <div className="h-1.5 w-4/5 rounded-full bg-white/10" />
              <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
              <div className="mt-3 flex gap-2"><div className="h-6 w-16 rounded-md" style={{ background: r.accent }} /><div className="h-6 w-12 rounded-md border border-white/15" /></div>
            </div>
          </div>
        </>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-space-950/90 via-space-950/10 to-transparent" />
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: `linear-gradient(to top, ${r.accent}38, transparent 55%)` }} />
      <span
        className="pointer-events-none absolute bottom-3 left-4 z-10 grid h-12 w-12 place-items-center rounded-2xl bg-white/95 text-base font-semibold shadow-lg ring-1 ring-black/5 transition-transform duration-500 group-hover:-translate-y-1"
        style={{ color: r.accent }}
      >
        {initials(r.name)}
      </span>
    </div>
  );
}

export function ReferenceCard({ r, lang, labels }: { r: Reference; lang: Locale; labels: RefLabels }) {
  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-space-900/60 transition duration-500 hover:-translate-y-0.5 hover:border-white/25 focus-within:border-neon-blue/60"
      style={{ ["--accent" as string]: r.accent }}
    >
      <Cover r={r} />
      
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-[11px] tracking-wide">
          <span className="font-medium" style={{ color: r.accent }}>{r.kind}</span>
          {r.country && (
            <>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/30" />
              <span className="inline-flex items-center gap-1.5 text-ink-faint"><RefFlag country={r.country} label={labels.countries[r.country]} />{labels.countries[r.country]}</span>
            </>
          )}
        </div>

        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-ink transition-colors">
          <Link href={`/${lang}/references/${r.id}`} className="after:absolute after:inset-0 after:z-[1] after:content-[''] focus-visible:outline-none">
            {r.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-muted">{r.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          <li className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${r.origin === "self" ? "border-neon-green/40 text-neon-green" : "border-white/15 text-ink-muted"}`}>{labels.origin[r.origin]}</li>
          {r.services.slice(0, 2).map((s) => (
            <li key={s} className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-ink-muted">{s}</li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <span className="inline-flex items-center gap-2 text-sm text-ink">
            {labels.details}
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" style={{ color: r.accent }}>→</span>
          </span>
          <a
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex min-h-8 items-center gap-1 rounded-sm font-mono text-xs text-ink-muted transition hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-blue"
          >
            {r.host} <span aria-hidden="true">↗</span>
            <span className="sr-only">(opens in new tab)</span>
          </a>
        </div>
      </div>
    </article>
  );
}
