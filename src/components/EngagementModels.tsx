import Link from "next/link";
import type { ComponentType } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { AuditArt, CareArt, FixedArt, HourlyArt, StepIcon } from "./EngagementArt";

const arts: ComponentType<{ color: string; className?: string }>[] = [AuditArt, HourlyArt, FixedArt, CareArt];
const accents = ["#3B82F6", "#F97316", "#10B981", "#8B5CF6"];

export function EngagementModels({ lang, dict }: { lang: Locale; dict: Dictionary["engagement"] }) {
  return (
    <section id="engagement" aria-labelledby="engagement-title" className="relative scroll-mt-16 border-t border-white/[0.06] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-neon-blue">{dict.eyebrow}</p>
        <h2 id="engagement-title" className="mt-3 max-w-xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          {dict.title}
        </h2>
        <p className="mt-4 max-w-3xl text-ink-muted">{dict.lead}</p>
        <p className="mt-2 max-w-3xl text-ink-muted">{dict.audience}</p>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dict.models.map((m, i) => {
            const Art = arts[i % arts.length];
            const c = accents[i % accents.length];
            return (
              <li key={m.title} className="min-w-0">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-space-900/60 transition duration-500 hover:-translate-y-1 hover:border-white/25">
                  <div
                    aria-hidden="true"
                    className="relative aspect-[8/5] overflow-hidden border-b border-white/[0.06]"
                    style={{ background: `radial-gradient(120% 90% at 50% 0%, ${c}38, transparent 65%), linear-gradient(160deg, ${c}18, #07090e 75%)` }}
                  >
                    <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:26px_26px]" />
                    <Art color={c} className="absolute inset-0 h-full w-full p-3 transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
                    <span className="absolute left-4 top-4 font-mono text-[11px] tracking-wider" style={{ color: c }}>
                      0{i + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-semibold tracking-tight text-ink">{m.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{m.text}</p>
                    <p className="mt-auto pt-5 font-mono text-[11px] leading-relaxed" style={{ color: c }}>
                      {m.fit}
                    </p>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>

        <h3 className="mt-14 text-xl font-semibold text-ink">{dict.stepsTitle}</h3>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {dict.steps.map((s, i) => {
            const c = accents[i % accents.length];
            return (
              <li key={s.title} className="relative flex gap-4 rounded-2xl border border-white/10 bg-space-900/40 p-5">
                <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border" style={{ borderColor: `${c}55`, background: `${c}14` }}>
                  <StepIcon index={i} color={c} />
                </span>
                <div className="min-w-0">
                  <span className="font-mono text-[11px]" style={{ color: c }}>0{i + 1}</span>
                  <h4 className="mt-0.5 font-semibold text-ink">{s.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <Link
          href={`/${lang}/audit`}
          className="mt-10 inline-flex min-h-11 items-center rounded-lg bg-neon-blue px-5 text-sm font-semibold text-space-950 transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-blue"
        >
          {dict.cta}
        </Link>
      </div>
    </section>
  );
}
