"use client";

import { useEffect, useRef, useState } from "react";
import type { EmbedState } from "@/lib/embed-check";
import type { RefLabels } from "@/i18n/trust";
import { useConsent } from "./ConsentProvider";

type Device = "desktop" | "tablet" | "mobile";
type Tab = "preview" | "live";
const widths: Record<Device, string> = { desktop: "100%", tablet: "820px", mobile: "390px" };

const btn =
  "inline-flex min-h-9 items-center gap-1.5 rounded-md border border-white/10 px-2.5 text-xs text-ink-muted transition hover:border-white/25 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-blue";

type Props = {
  url: string;
  host: string;
  name: string;
  accent: string;
  embed: EmbedState;
  labels: RefLabels["live"];
  /** Lokales Vorschaubild der Startseite (kein Fremdserver); null = nur Live-Ansicht */
  shot: string | null;
};

/**
 * Browserfenster mit zwei Ansichten:
 * - Vorschau: lokal gespeichertes Bild der Startseite, jederzeit ohne Einwilligung sichtbar.
 * - Live: die echte Website im Iframe, erst nach Einwilligung bzw. Klick (Datenschutz).
 */
export function LiveView({ url, host, name, accent, embed, labels, shot }: Props) {
  const { refsAllowed } = useConsent();
  const [tab, setTab] = useState<Tab>(shot ? "preview" : "live");
  const [clicked, setClicked] = useState(false);
  const [device, setDevice] = useState<Device>("desktop");
  const [nonce, setNonce] = useState(0);
  const [fs, setFs] = useState(false);
  const [canFs, setCanFs] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCanFs(!!document.fullscreenEnabled);
    const onChange = () => setFs(document.fullscreenElement === box.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFs = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void box.current?.requestFullscreen();
  };

  const blocked = embed === "no";
  const live = tab === "live";
  const loaded = live && (refsAllowed || clicked) && !blocked;
  const primary =
    "inline-flex min-h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold text-space-950 transition hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-blue";

  return (
    <div
      ref={box}
      className={`flex flex-col overflow-hidden border border-white/10 bg-space-900 shadow-[0_40px_120px_-50px_rgba(0,0,0,1)] ${fs ? "h-screen rounded-none" : "rounded-2xl"}`}
      style={{ ["--accent" as string]: accent }}
    >
      <div role="toolbar" aria-label={labels.toolbar} className="flex flex-wrap items-center gap-3 border-b border-white/10 bg-space-950 px-3 py-2.5">
        <span aria-hidden="true" className="hidden gap-1.5 sm:flex"><i className="h-2.5 w-2.5 rounded-full bg-red-400/70" /><i className="h-2.5 w-2.5 rounded-full bg-amber-400/70" /><i className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" /></span>
        <span className="flex min-w-0 flex-1 basis-40 items-center gap-2 rounded-md bg-white/[0.06] px-3 py-1.5 font-mono text-xs text-ink-muted" dir="ltr">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
          <span className="truncate">{host}</span>
        </span>

        {shot && (
          <div role="group" aria-label={labels.toolbar} className="flex gap-1">
            {(["preview", "live"] as const).map((t) => (
              <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)} className={`${btn} ${tab === t ? "!border-white/30 !text-ink" : ""}`}>
                {t === "preview" ? labels.tabPreview : labels.tabLive}
              </button>
            ))}
          </div>
        )}

        {live && (
          <div role="group" aria-label={labels.devices} className="flex gap-1">
            {(["desktop", "tablet", "mobile"] as const).map((d) => (
              <button key={d} type="button" aria-pressed={device === d} onClick={() => setDevice(d)} className={`${btn} ${device === d ? "!border-white/30 !text-ink" : ""}`}>
                {labels[d]}
              </button>
            ))}
          </div>
        )}

        <div className="flex gap-1">
          {live && (
            <button type="button" onClick={() => setNonce((n) => n + 1)} disabled={!loaded} className={btn} aria-label={labels.reload}>
              <span aria-hidden="true">↻</span><span className="hidden sm:inline">{labels.reload}</span>
            </button>
          )}
          {canFs && (
            <button type="button" onClick={toggleFs} className={btn} aria-pressed={fs}>
              <span aria-hidden="true">{fs ? "⤡" : "⤢"}</span><span className="hidden sm:inline">{fs ? labels.exitFullscreen : labels.fullscreen}</span>
            </button>
          )}
          <a href={url} target="_blank" rel="noopener noreferrer" className={`${btn} hover:no-underline`}>
            {labels.open} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className={`relative flex-1 overflow-auto bg-space-950 ${fs ? "" : "h-[70vh] min-h-[480px]"}`} tabIndex={0} aria-label={live ? labels.liveNote : labels.shotHint}>
        {!live && shot ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={shot} alt={`${name}: ${labels.shotHint}`} className="block h-auto w-full" decoding="async" />
        ) : (
          <div className="mx-auto h-full transition-[max-width] duration-300" style={{ maxWidth: widths[device] }}>
            {loaded ? (
              <iframe
                key={nonce}
                src={url}
                title={`${labels.frameTitle} ${name}`}
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                referrerPolicy="no-referrer"
                allow=""
                className={`block h-full w-full bg-white ${device !== "desktop" ? "border-x border-white/10" : ""}`}
              />
            ) : (
              <div className="relative grid h-full place-items-center overflow-hidden px-6 py-10 text-center">
                <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 rounded-full opacity-30 blur-[90px]" style={{ background: `radial-gradient(closest-side, ${accent}, transparent)` }} />
                <div className="relative max-w-md">
                  <p className="font-mono text-sm text-ink" dir="ltr">{host}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">{blocked ? labels.notEmbeddable : labels.consent.replace("{host}", host)}</p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    {blocked ? (
                      <a href={url} target="_blank" rel="noopener noreferrer" className={primary} style={{ background: accent }}>
                        {labels.open} <span aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <button type="button" onClick={() => setClicked(true)} className={primary} style={{ background: accent }}>
                        <span aria-hidden="true">▶</span> {labels.load}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <p className="border-t border-white/10 bg-space-950 px-4 py-2 text-center text-xs text-ink-faint">{live ? (loaded ? labels.loadHint : labels.liveNote) : labels.shotNote}</p>
    </div>
  );
}
