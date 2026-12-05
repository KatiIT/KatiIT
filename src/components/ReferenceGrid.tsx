"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { EmbedState } from "@/lib/embed-check";
import type { RefCategory, RefLabels, Reference } from "@/i18n/trust";
import { ReferenceCard } from "./ReferenceCard";

export function ReferenceGrid({ refs, lang, labels, embedMap }: { refs: Reference[]; lang: Locale; labels: RefLabels; embedMap: Record<string, EmbedState> }) {
  const [cat, setCat] = useState<RefCategory | "all">("all");
  const [live, setLive] = useState(false);
  const canPreview = refs.some((r) => embedMap[r.id] !== "no");

  const cats = useMemo(() => {
    const counts = new Map<RefCategory, number>();
    refs.forEach((r) => counts.set(r.category, (counts.get(r.category) ?? 0) + 1));
    return [...counts.entries()];
  }, [refs]);

  const shown = cat === "all" ? refs : refs.filter((r) => r.category === cat);
  const chip = (active: boolean) =>
    `inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-blue ${
      active ? "border-neon-blue/60 bg-neon-blue/10 text-ink" : "border-white/10 text-ink-muted hover:border-white/25 hover:text-ink"
    }`;

  return (
    <>
      <div role="group" aria-label={labels.filterLabel} className="mt-10 flex flex-wrap gap-2">
        <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")} className={chip(cat === "all")}>
          {labels.filterAll} <span className="font-mono text-xs text-ink-faint">{refs.length}</span>
        </button>
        {cats.map(([c, n]) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={chip(cat === c)}>
            {labels.categories[c]} <span className="font-mono text-xs text-ink-faint">{n}</span>
          </button>
        ))}
      </div>
      {canPreview && (
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <button
            type="button"
            aria-pressed={live}
            onClick={() => setLive((v) => !v)}
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 px-4 text-sm text-ink transition hover:border-white/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-blue"
          >
            <span aria-hidden="true">{live ? "■" : "▶"}</span> {live ? labels.preview.off : labels.preview.on}
          </button>
          {!live && <p className="max-w-2xl text-xs leading-relaxed text-ink-faint">{labels.preview.consent}</p>}
        </div>
      )}
      <p className="sr-only" aria-live="polite">{shown.length} {labels.resultsCount}</p>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((r) => (
          <li key={r.id} className="min-w-0">
            <ReferenceCard r={r} lang={lang} labels={labels} live={live && embedMap[r.id] !== "no"} />
          </li>
        ))}
      </ul>
    </>
  );
}
