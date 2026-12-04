import type { Country } from "@/data/references";

/** Kleine Flaggen als SVG, weil Flaggen-Emojis unter Windows nicht dargestellt werden. */
export function RefFlag({ country, label }: { country: Country; label: string }) {
  return (
    <span role="img" aria-label={label} className="relative inline-flex h-[11px] w-[15px] shrink-0 overflow-hidden rounded-[3px] ring-1 ring-white/20">
      {country === "ca" ? (
        <svg viewBox="0 0 90 60" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
          <rect width="90" height="60" fill="#FAFAFA" />
          <rect width="22" height="60" fill="#D80621" />
          <rect width="22" height="60" x="68" fill="#D80621" />
          <path d="M45 12 51 26 64 22 59 36 72 41 60 47 64 58 52 53 49 66 45 56 41 66 38 53 26 58 30 47 18 41 31 36 26 22 39 26Z" transform="translate(0 -6) scale(1 .95)" fill="#D80621" />
        </svg>
      ) : (
        <svg viewBox="0 0 90 60" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
          <rect width="90" height="20" fill="#00732F" />
          <rect width="90" height="20" y="20" fill="#FAFAFA" />
          <rect width="90" height="20" y="40" fill="#000" />
          <rect width="24" height="60" fill="#EE2B2B" />
        </svg>
      )}
    </span>
  );
}
