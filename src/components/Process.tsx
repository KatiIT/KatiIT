import type { Dictionary } from "@/i18n/types";

const accents = ["#3B82F6", "#F97316", "#10B981"];

const panel = "rgba(255,255,255,0.05)";
const line = "rgba(255,255,255,0.28)";
const soft = "rgba(255,255,255,0.14)";

function ProcessStepArt({ stepIndex, color }: { stepIndex: number; color: string }) {
  return (
    <svg
      viewBox="0 0 400 250"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className="absolute inset-0 h-full w-full p-3 transition-transform duration-700 ease-out group-hover:scale-[1.05]"
      style={{ color }}
    >
      {stepIndex === 0 && (
        <>
          {[150, 112, 74].map((y, idx) => (
            <g key={y}>
              <rect x="44" y={y} width="176" height="28" rx="8" fill={panel} stroke={line} />
              <circle cx="62" cy={y + 14} r="4" fill="currentColor" opacity={idx === 1 ? 1 : 0.55} />
              <rect x="76" y={y + 11} width={70 - idx * 12} height="6" rx="3" fill={soft} />
              <rect x="190" y={y + 10} width="18" height="8" rx="4" fill={soft} />
            </g>
          ))}
          <rect x="262" y="58" width="96" height="126" rx="12" fill={panel} stroke={line} />
          <rect x="278" y="76" width="44" height="7" rx="3.5" fill="currentColor" />
          {[96, 112, 128].map((y) => (
            <g key={y}>
              <rect x="278" y={y} width="12" height="12" rx="3" stroke="currentColor" strokeWidth="2" />
              <path d={`M281 ${y + 6}l2.5 2.5 4.5-5`} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="298" y={y + 3} width="42" height="6" rx="3" fill={soft} />
            </g>
          ))}
          <circle cx="196" cy="124" r="36" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="4" />
          <path d="M222 150l28 30" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
        </>
      )}

      {stepIndex === 1 && (
        <>
          <rect x="52" y="52" width="112" height="64" rx="10" fill={panel} stroke={line} />
          <rect x="236" y="52" width="112" height="64" rx="10" fill={panel} stroke={line} />
          <rect x="144" y="142" width="112" height="64" rx="10" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2.5" />
          <path d="M164 84h72M108 116v26l36 28M292 116v26l-36 28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="200" cy="174" r="10" fill="currentColor" />
        </>
      )}

      {stepIndex >= 2 && (
        <>
          <path d="M200 40l62 30-62 30-62-30z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M138 70v52l62 30v-52z" fill={panel} stroke={line} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M262 70v52l-62 30v-52z" fill="currentColor" fillOpacity="0.12" stroke={line} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="232" cy="125" r="17" fill="currentColor" />
          <path d="M224 125l6 6 11-12" stroke="#07090e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M72 204h256" stroke={line} strokeWidth="3" strokeLinecap="round" />
          <path d="M72 204h170" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export function Process({ dict }: { dict: Dictionary["process"] }) {
  return (
    <section id="process" aria-labelledby="process-title" className="relative scroll-mt-16 border-t border-white/[0.06] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-neon-orange">{dict.eyebrow}</p>
        <h2 id="process-title" className="mt-3 max-w-xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          {dict.title}
        </h2>
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {dict.steps.map((s, i) => {
            const c = accents[i % accents.length];
            return (
              <li key={s.title} className="min-w-0">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-space-900/60 transition duration-500 hover:-translate-y-1 hover:border-white/25">
                  <div
                    aria-hidden="true"
                    className="relative aspect-[8/5] overflow-hidden border-b border-white/[0.06]"
                    style={{
                      background: `radial-gradient(120% 90% at 50% 0%, ${c}38, transparent 65%), linear-gradient(160deg, ${c}18, #07090e 75%)`,
                    }}
                  >
                    <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:26px_26px]" />
                    <ProcessStepArt stepIndex={i} color={c} />
                    <span className="absolute left-4 top-4 font-mono text-[11px] tracking-wider" style={{ color: c }}>
                      0{i + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-semibold tracking-tight text-ink">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{s.text}</p>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
