/**
 * Sprachunabhängige Daten der Referenzen. Wird auch von next.config.ts gelesen (CSP frame-src),
 * deshalb keine Pfad-Aliase (@/…) und keine Importe aus der App.
 */
export type Origin = "self" | "team";
export type Country = "ca" | "ae";
export type RefCategory = "health" | "beauty" | "business" | "education" | "shop";

export type RefData = {
  /** Slug der Detailseite: /de/references/<id> */
  id: string;
  name: string;
  url: string;
  host: string;
  /** Akzentfarbe der Karte und der Detailseite */
  accent: string;
  category: RefCategory;
  origin: Origin;
  country?: Country;
  /** false = nie einbetten (z. B. wenn der Kunde es untersagt). Sonst wird die Einbettbarkeit serverseitig geprüft. */
  embed: false;
};

export const refData: RefData[] = [
  { id: "phoenix-physio", name: "Phoenix Physio", url: "https://www.phoenixphysio.ca/", host: "phoenixphysio.ca", accent: "#D4AF37", category: "health", origin: "team", country: "ca", embed: false },
  { id: "plastic-surgery-exams", name: "Plastic Surgery Exams", url: "https://www.plasticsurgeryexams.com/", host: "plasticsurgeryexams.com", accent: "#1F4F99", category: "education", origin: "self", embed: false },
  { id: "nasim-laser", name: "Nasim Laser & Beauty", url: "https://nasimlaser.ca/", host: "nasimlaser.ca", accent: "#B48E2B", category: "beauty", origin: "team", country: "ca", embed: false },
  { id: "york-rehab-clinic", name: "York Rehab Clinic", url: "https://www.yorkrehabclinic.ca/", host: "yorkrehabclinic.ca", accent: "#88C99D", category: "health", origin: "team", country: "ca", embed: false },
  { id: "dentistry-on-mosley", name: "Dentistry on Mosley", url: "https://dentistryonmosley.ca/", host: "dentistryonmosley.ca", accent: "#B68913", category: "health", origin: "team", country: "ca", embed: false },
  { id: "arc-net-uae", name: "ARC NET UAE", url: "https://arcnetuae.com/", host: "arcnetuae.com", accent: "#D52128", category: "business", origin: "team", country: "ae", embed: false },
  { id: "green-designers-group", name: "Green Designers Group", url: "https://greendesignersgroup.com/", host: "greendesignersgroup.com", accent: "#416F4E", category: "shop", origin: "team", embed: false },
  { id: "york-wellness-clinic", name: "York Wellness Clinic", url: "https://www.yorkwellnessclinic.ca/", host: "yorkwellnessclinic.ca", accent: "#0AA5C0", category: "health", origin: "team", country: "ca", embed: false },
  { id: "al-insaf", name: "Al Insaf Advocates", url: "https://www.alinsaf.ae/", host: "alinsaf.ae", accent: "#B8923F", category: "business", origin: "team", country: "ae", embed: false },
  { id: "universal-truck", name: "Universal Truck", url: "https://ut.nisoweb.com/", host: "ut.nisoweb.com", accent: "#0439FF", category: "business", origin: "team", country: "ae", embed: false },
  { id: "york-wellness-aesthetics", name: "York Wellness Aesthetics", url: "https://www.yorkwellnessaesthetics.ca/", host: "yorkwellnessaesthetics.ca", accent: "#FFC03B", category: "beauty", origin: "team", country: "ca", embed: false },
];

/** Alle Origins, die in einem Iframe geladen werden dürfen (apex + www, weil Weiterleitungen ebenfalls der CSP unterliegen). */
export function frameOrigins(): string[] {
  const out = new Set<string>();
  for (const r of refData) {
    if (r.embed === false) continue;
    const h = new URL(r.url).hostname.replace(/^www\./, "");
    out.add(`https://${h}`);
    out.add(`https://www.${h}`);
  }
  return [...out];
}
