import Link from "next/link";
import type { ComponentType } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { AuditArt, CareArt, FixedArt, HourlyArt } from "./EngagementArt";

type ArtProps = { color: string; className?: string };

const arts: ComponentType<ArtProps>[] = [AuditArt, HourlyArt, FixedArt, CareArt];
const accents = ["#3B82F6", "#F97316", "#10B981", "#8B5CF6"];

const fallbackStepNotes: Record<Locale, string[]> = {
  de: [
    "Schritt 1 · 15 Min. unverbindlich",
    "Schritt 2 · Klarer Rahmen & Angebot",
    "Schritt 3 · Iterativ & nachvollziehbar",
    "Schritt 4 · Saubere Übergabe",
  ],
  en: [
    "Step 1 · 15 min, no obligation",
    "Step 2 · Clear scope & proposal",
    "Step 3 · Iterative & verifiable",
    "Step 4 · Clean handover",
  ],
};

function DiscoveryStepArt({ color, className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 240 150" fill="none" className={className} aria-hidden="true">
      <rect x="38" y="32" width="104" height="60" rx="10" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.12" />
      <path d="M62 92L52 110L78 92" stroke={color} strokeWidth="2" strokeLinejoin="round" fill={color} fillOpacity="0.12" />
      <line x1="56" y1="54" x2="120" y2="54" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.85" />
      <line x1="56" y1="70" x2="102" y2="70" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.55" />

      <rect x="108" y="54" width="94" height="52" rx="10" stroke={color} strokeWidth="2" fill="#07090e" fillOpacity="0.85" />
      <path d="M180 106L188 120L168 106" stroke={color} strokeWidth="2" strokeLinejoin="round" fill="#07090e" />
      <circle cx="134" cy="80" r="3.5" fill={color} />
      <circle cx="155" cy="80" r="3.5" fill={color} opacity="0.7" />
      <circle cx="176" cy="80" r="3.5" fill={color} opacity="0.45" />
    </svg>
  );
}

function ScopeStepArt({ color, className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 240 150" fill="none" className={className} aria-hidden="true">
      <rect x="64" y="24" width="112" height="102" rx="10" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.1" />
      <path d="M84 52L91 59L102 46" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="112" y1="53" x2="156" y2="53" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.85" />

      <path d="M84 76L91 83L102 70" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="112" y1="77" x2="150" y2="77" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.65" />

      <rect x="85" y="95" width="14" height="14" rx="3" stroke={color} strokeWidth="1.8" opacity="0.7" />
      <line x1="112" y1="102" x2="142" y2="102" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
}

function ImplementationStepArt({ color, className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 240 150" fill="none" className={className} aria-hidden="true">
      <rect x="44" y="28" width="152" height="94" rx="10" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.1" />
      <line x1="44" y1="48" x2="196" y2="48" stroke={color} strokeWidth="1.5" opacity="0.45" />
      <circle cx="60" cy="38" r="3" fill={color} />
      <circle cx="72" cy="38" r="3" fill={color} opacity="0.65" />
      <circle cx="84" cy="38" r="3" fill={color} opacity="0.4" />

      <path d="M72 72L86 84L72 96" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="98" y1="96" x2="124" y2="96" stroke={color} strokeWidth="2.2" strokeLinecap="round" />

      <rect x="134" y="66" width="44" height="8" rx="4" fill={color} fillOpacity="0.25" />
      <rect x="134" y="66" width="32" height="8" rx="4" fill={color} />
      <rect x="134" y="84" width="44" height="8" rx="4" fill={color} fillOpacity="0.25" />
      <rect x="134" y="84" width="44" height="8" rx="4" fill={color} opacity="0.8" />
    </svg>
  );
}

function HandoverStepArt({ color, className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 240 150" fill="none" className={className} aria-hidden="true">
      <rect x="86" y="64" width="68" height="54" rx="10" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.12" />
      <path d="M100 64V48C100 36.9543 108.954 28 120 28C131.046 28 140 36.9543 140 48V64" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <circle cx="120" cy="86" r="6" stroke={color} strokeWidth="2" />
      <line x1="120" y1="92" x2="120" y2="103" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M168 48L182 62M182 48L168 62" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

const stepArts: ComponentType<ArtProps>[] = [
  DiscoveryStepArt,
  ScopeStepArt,
  ImplementationStepArt,
  HandoverStepArt,
];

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
        <ol className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {dict.steps.map((s, i) => {
            const StepArt = stepArts[i % stepArts.length];
            const c = accents[i % accents.length];
            const note = fallbackStepNotes[lang][i] ?? `0${i + 1}`;
            return (
              <li key={s.title} className="min-w-0">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-space-900/60 transition duration-500 hover:-translate-y-1 hover:border-white/25">
                  <div
                    aria-hidden="true"
                    className="relative aspect-[8/5] overflow-hidden border-b border-white/[0.06]"
                    style={{ background: `radial-gradient(120% 90% at 50% 0%, ${c}38, transparent 65%), linear-gradient(160deg, ${c}18, #07090e 75%)` }}
                  >
                    <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:26px_26px]" />
                    <StepArt color={c} className="absolute inset-0 h-full w-full p-3 transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
                    <span className="absolute left-4 top-4 font-mono text-[11px] tracking-wider" style={{ color: c }}>
                      0{i + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h4 className="text-lg font-semibold tracking-tight text-ink">{s.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.text}</p>
                    <p className="mt-auto pt-5 font-mono text-[11px] leading-relaxed" style={{ color: c }}>
                      {note}
                    </p>
                  </div>
                </article>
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
