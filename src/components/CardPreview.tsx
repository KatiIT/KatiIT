"use client";

import { useEffect, useRef, useState } from "react";

const W = 1280;
const H = 800;

/** Verkleinerte Live-Vorschau einer Website (Desktop-Breite 1280 px, auf Kartenbreite skaliert). */
export function CardPreview({ url, title }: { url: string; title: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={wrap} aria-hidden="true" className="absolute inset-0 overflow-hidden bg-white">
      <iframe
        src={url}
        title={title}
        tabIndex={-1}
        loading="lazy"
        sandbox="allow-scripts allow-same-origin"
        referrerPolicy="no-referrer"
        allow=""
        className="pointer-events-none origin-top-left border-0"
        style={{ width: W, height: H, transform: `scale(${scale})` }}
      />
    </div>
  );
}
