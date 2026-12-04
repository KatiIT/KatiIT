import "server-only";

export type EmbedState = "yes" | "no" | "unknown";

/**
 * Prüft serverseitig, ob eine Website das Einbetten in einen Iframe erlaubt
 * (X-Frame-Options bzw. CSP frame-ancestors). Das Ergebnis wird gecacht; bei Netzwerkfehlern
 * bleibt der Zustand „unknown“ und die Seite versucht es trotzdem mit Hinweis.
 */
export async function checkEmbeddable(url: string, ownHost: string): Promise<EmbedState> {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      signal: AbortSignal.timeout(6000),
      headers: { "user-agent": "KatiIT-embed-check/1.0 (+https://katiit.com)" },
      next: { revalidate: 86400 },
    });
    res.body?.cancel().catch(() => {});

    const xfo = res.headers.get("x-frame-options")?.toLowerCase();
    if (xfo && /deny|sameorigin|allow-from/.test(xfo)) return "no";

    const csp = res.headers.get("content-security-policy");
    const fa = csp?.split(";").map((s) => s.trim()).find((s) => s.toLowerCase().startsWith("frame-ancestors"));
    if (fa) {
      const tokens = fa.toLowerCase().split(/\s+/).slice(1);
      if (tokens.includes("*")) return "yes";
      if (tokens.some((t) => t.replace(/^https?:\/\//, "") === ownHost.toLowerCase())) return "yes";
      return "no";
    }
    return "yes";
  } catch {
    return "unknown";
  }
}
