import type { ReactNode } from "react";

/**
 * Illustrationen für die Zusammenarbeits-Karten (reine SVGs, keine externen Bilder).
 * Farbe über `color`; Linien und Flächen nutzen currentColor bzw. weiß mit Transparenz.
 */
type P = { color: string; className?: string };

const Frame = ({ color, className, children }: P & { children: ReactNode }) => (
  <svg viewBox="0 0 400 250" fill="none" aria-hidden="true" focusable="false" className={className} style={{ color }}>
    {children}
  </svg>
);

const panel = "rgba(255,255,255,0.05)";
const line = "rgba(255,255,255,0.28)";
const soft = "rgba(255,255,255,0.14)";

/** Architektur-Audit: Systemschichten unter der Lupe, daneben der schriftliche Befund */
export function AuditArt(p: P) {
  return (
    <Frame {...p}>
      {[150, 112, 74].map((y, i) => (
        <g key={y}>
          <rect x="44" y={y} width="176" height="28" rx="8" fill={panel} stroke={line} />
          <circle cx="62" cy={y + 14} r="4" fill="currentColor" opacity={i === 1 ? 1 : 0.55} />
          <rect x="76" y={y + 11} width={70 - i * 12} height="6" rx="3" fill={soft} />
          <rect x="190" y={y + 10} width="18" height="8" rx="4" fill={soft} />
        </g>
      ))}
      <path d="M132 178v-8M132 140v-8" stroke={line} strokeWidth="2" strokeLinecap="round" />
      {/* Befund */}
      <rect x="262" y="58" width="96" height="126" rx="12" fill={panel} stroke={line} />
      <rect x="278" y="76" width="44" height="7" rx="3.5" fill="currentColor" />
      {[96, 112, 128].map((y) => (
        <g key={y}>
          <rect x="278" y={y} width="12" height="12" rx="3" stroke="currentColor" strokeWidth="2" />
          <path d={`M281 ${y + 6}l2.5 2.5 4.5-5`} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="298" y={y + 3} width="42" height="6" rx="3" fill={soft} />
        </g>
      ))}
      <path d="M278 160h62" stroke={soft} strokeWidth="6" strokeLinecap="round" />
      <path d="M278 160h38" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      {/* Lupe */}
      <circle cx="196" cy="124" r="36" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="4" />
      <path d="M222 150l28 30" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
      <path d="M182 124l10 10 18-20" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M236 124h26" stroke={line} strokeWidth="2" strokeDasharray="4 5" strokeLinecap="round" />
    </Frame>
  );
}

/** Beratung nach Aufwand: Uhr und Gesprächsblasen */
export function HourlyArt(p: P) {
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <Frame {...p}>
      <circle cx="140" cy="128" r="70" fill={panel} stroke={line} strokeWidth="2" />
      <circle cx="140" cy="128" r="70" stroke="currentColor" strokeWidth="5" strokeDasharray="330 440" strokeLinecap="round" transform="rotate(-90 140 128)" />
      {ticks.map((a) => (
        <line key={a} x1="140" y1="70" x2="140" y2={a % 90 === 0 ? 80 : 76} stroke={line} strokeWidth={a % 90 === 0 ? 3 : 2} strokeLinecap="round" transform={`rotate(${a} 140 128)`} />
      ))}
      <path d="M140 128V86" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M140 128l28 16" stroke="#fff" strokeOpacity="0.85" strokeWidth="5" strokeLinecap="round" />
      <circle cx="140" cy="128" r="7" fill="currentColor" />
      {/* Blasen */}
      <g>
        <rect x="236" y="56" width="124" height="58" rx="16" fill={panel} stroke={line} strokeWidth="2" />
        <path d="M252 114l-6 16 22-16" fill={panel} stroke={line} strokeWidth="2" strokeLinejoin="round" />
        <rect x="236.5" y="110" width="30" height="6" fill={panel} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={270 + i * 22} cy="85" r="6" fill="currentColor" opacity={0.45 + i * 0.25} className="motion-safe:animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
        ))}
      </g>
      <g>
        <rect x="214" y="144" width="146" height="62" rx="16" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="2" />
        <path d="M338 206l6 16-22-16" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <rect x="232" y="162" width="96" height="7" rx="3.5" fill="currentColor" />
        <rect x="232" y="180" width="64" height="7" rx="3.5" fill="currentColor" opacity="0.5" />
      </g>
    </Frame>
  );
}

/** Projekt mit festem Umfang: Paket mit Abnahme, darunter feste Meilensteine */
export function FixedArt(p: P) {
  const xs = [56, 152, 248, 344];
  return (
    <Frame {...p}>
      {/* Paket */}
      <path d="M200 40l62 30-62 30-62-30z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M138 70v52l62 30v-52z" fill={panel} stroke={line} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M262 70v52l-62 30v-52z" fill="currentColor" fillOpacity="0.12" stroke={line} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M176 60l62 30" stroke="#fff" strokeOpacity="0.5" strokeWidth="6" strokeLinecap="round" />
      <circle cx="232" cy="125" r="17" fill="currentColor" />
      <path d="M224 125l6 6 11-12" stroke="#07090e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {/* Meilensteine */}
      <path d="M56 204h288" stroke={line} strokeWidth="3" strokeLinecap="round" />
      <path d="M56 204h192" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      {xs.map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="204" r="13" fill={i < 3 ? "currentColor" : "#07090e"} stroke="currentColor" strokeWidth="3" />
          {i < 3 ? (
            <path d={`M${x - 6} 204l4.5 4.5 8-9`} stroke="#07090e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <path d={`M${x - 4} 211v-14l11 4.5-11 4.5`} stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" fillOpacity="0.4" />
          )}
          <rect x={x - 16} y="226" width="32" height="5" rx="2.5" fill={soft} />
        </g>
      ))}
    </Frame>
  );
}

/** Laufende Betreuung: Schutzschild im Kreislauf aus Wartung, Updates und Überwachung */
export function CareArt(p: P) {
  return (
    <Frame {...p}>
      <circle cx="200" cy="112" r="74" stroke={soft} strokeWidth="2" strokeDasharray="3 8" strokeLinecap="round" />
      <path d="M200 38a74 74 0 0 1 64 37" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M262 62l4 15-15 3" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M200 186a74 74 0 0 1-64-37" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      <path d="M138 162l-4-15 15-3" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Schild */}
      <path d="M200 70l38 14v30c0 24-16 40-38 50-22-10-38-26-38-50V84z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
      <path d="M184 118l12 12 22-26" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {/* Puls */}
      <path d="M40 216h96l12-26 18 48 16-38 12 16h166" stroke={soft} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40 216h96l12-26 18 48 16-38 12 16h40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="304" cy="216" r="5" fill="currentColor" className="motion-safe:animate-pulse" />
      <circle cx="304" cy="216" r="10" stroke="currentColor" strokeOpacity="0.4" strokeWidth="2" />
    </Frame>
  );
}

/** Kleine Symbole für die vier ersten Schritte */
export function StepIcon({ index, color }: { index: number; color: string }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false } as const;
  switch (index) {
    case 0: // Erstgespräch
      return (
        <svg {...common}>
          <path d="M4 5h16v10H9l-5 4z" />
          <path d="M8 9h8M8 12h5" />
        </svg>
      );
    case 1: // Umfang & Angebot
      return (
        <svg {...common}>
          <path d="M7 3h8l4 4v14H7z" />
          <path d="M15 3v4h4M10 12h6M10 16h6" />
        </svg>
      );
    case 2: // Umsetzung
      return (
        <svg {...common}>
          <path d="M9 7l-5 5 5 5M15 7l5 5-5 5M13.5 5l-3 14" />
        </svg>
      );
    default: // Übergabe
      return (
        <svg {...common}>
          <circle cx="8" cy="12" r="4" />
          <path d="M12 12h9M18 12v4M15 12v3" />
        </svg>
      );
  }
}
