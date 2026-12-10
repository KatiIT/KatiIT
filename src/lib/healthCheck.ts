const PARKED_INDICATORS = [
  "parklogic",
  "sedo",
  "dan.com",
  "afternic",
  "hugedomains",
  "domain for sale",
  "this domain is for sale",
  "parked domain",
  "coming soon",
  "under construction",
  "this page has been created by",
];

const urlCheckCache = new Map<string, Promise<boolean>>();

export function isLiveHomepage(url: string, timeoutMs = 5000): Promise<boolean> {
  const cached = urlCheckCache.get(url);
  if (cached) return cached;

  const check = (async () => {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return false;
      }

      const response = await fetch(parsed.toString(), {
        method: "GET",
        redirect: "follow",
        signal: AbortSignal.timeout(timeoutMs),
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; KatiIT-LinkCheck/1.0)",
        },
      });

      if (!response.ok) {
        return false;
      }

      const finalHost = new URL(response.url).hostname.toLowerCase();
      if (PARKED_INDICATORS.some((indicator) => finalHost.includes(indicator))) {
        return false;
      }

      const html = (await response.text()).slice(0, 20000).toLowerCase();
      if (html.trim().length < 200) {
        return false;
      }

      return !PARKED_INDICATORS.some((indicator) => html.includes(indicator));
    } catch {
      return false;
    }
  })();

  urlCheckCache.set(url, check);
  return check;
}

export async function filterLiveReferences<T extends { url: string }>(refs: T[]): Promise<T[]> {
  const results = await Promise.all(refs.map((r) => isLiveHomepage(r.url)));
  return refs.filter((_, idx) => results[idx]);
}
