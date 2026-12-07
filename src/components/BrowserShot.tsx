import type { CSSProperties } from "react";

type Props = {
  /** Lokales Bild; ohne Bild erscheint ein neutraler Platzhalter */
  src: string | null;
  host: string;
  alt: string;
  accent: string;
  /** Hero = große Ansicht ganz oben, compact = Galerie-Kachel */
  variant?: "hero" | "compact";
  priority?: boolean;
};

/** Statisches Browserfenster mit Bild der Startseite (kein Iframe, keine Fremdverbindung). */
export function BrowserShot({ src, host, alt, accent, variant = "hero", priority = false }: Props) {
  const hero = variant === "hero";
  const placeholder: CSSProperties = {
    background: `radial-gradient(120% 90% at 15% 0%, ${accent}55, transparent 60%), linear-gradient(135deg, ${accent}22, #05070d 70%)`,
  };
  return (
    <div className={`overflow-hidden border border-white/10 bg-space-900 shadow-[0_30px_100px_-40px_rgba(0,0,0,1)] ${hero ? "rounded-[1.75rem]" : "rounded-xl"}`}>
      <div className={`flex items-center gap-2 border-b border-white/10 bg-space-950 ${hero ? "px-4 py-3" : "px-3 py-2"}`}>
        <span aria-hidden="true" className="flex gap-1.5">
          <i className={`rounded-full bg-red-400/70 ${hero ? "h-2.5 w-2.5" : "h-2 w-2"}`} />
          <i className={`rounded-full bg-amber-400/70 ${hero ? "h-2.5 w-2.5" : "h-2 w-2"}`} />
          <i className={`rounded-full bg-emerald-400/70 ${hero ? "h-2.5 w-2.5" : "h-2 w-2"}`} />
        </span>
        <span className={`ms-2 truncate font-mono text-ink-faint ${hero ? "text-[11px]" : "text-[10px]"}`} dir="ltr">{host}</span>
      </div>
      <div className="relative aspect-[16/10] w-full overflow-hidden" style={placeholder}>
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            width={1280}
            height={800}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ) : (
          <div className="grid h-full place-items-center">
            <p className="font-mono text-sm text-ink-muted" dir="ltr">{host}</p>
          </div>
        )}
      </div>
    </div>
  );
}
