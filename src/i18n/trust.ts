import { covers } from "@/data/covers";
import { refData, type Country, type Origin, type RefCategory, type RefData } from "@/data/references";
import type { Locale } from "./config";

export type { Country, Origin, RefCategory };

/** Sprachunabhängige Daten plus lokalisierte Texte. */
export type Reference = RefData & {
  kind: string;
  region: string;
  summary: string;
  services: string[];
  /** Lokales Vorschaubild vorhanden (siehe src/data/covers.ts) */
  cover?: { full: boolean };
  /** Leere Strings werden auf der Detailseite ausgeblendet. */
  role: string;
  result: string;
  tech: string;
};

export type RefLabels = {
  role: string; result: string; tech: string; services: string; region: string; visit: string; quote: string;
  details: string; count: string; liveBadge: string;
  origin: Record<Origin, string>;
  categories: Record<RefCategory, string>;
  countries: Record<Country, string>;
  filterAll: string; filterLabel: string; resultsCount: string;
  home: string; allRefs: string; breadcrumb: string; client: string; field: string; country: string; implementation: string;
  ask: string; about: string; whatWeDid: string; prev: string; next: string; related: string; relatedLead: string;
  live: {
    title: string; load: string; consent: string; notEmbeddable: string; loadHint: string; reload: string;
    fullscreen: string; exitFullscreen: string; open: string; devices: string; desktop: string; tablet: string; mobile: string;
    toolbar: string; frameTitle: string;
    tabPreview: string; tabLive: string; shotHint: string; shotNote: string; liveNote: string;
  };
};

export type TrustCopy = {
  eyebrow: string;
  title: string;
  lead: string;
  labels: RefLabels;
  quote: string;
  refs: Reference[];
  team: { eyebrow: string; title: string; text: string; points: string[]; visit: string; url: string; host: string; note: string };
};

type Text = Pick<Reference, "kind" | "region" | "summary" | "services" | "role" | "result" | "tech">;
const none = { role: "", result: "", tech: "" };

const textDe: Record<string, Text> = {
  "phoenix-physio": {
    kind: "Website für eine Praxis", region: "Concord, Ontario (Kanada)",
    summary: "Moderner Webauftritt und Terminerlebnis für eine Physiotherapie-Praxis an der Rutherford Rd in Concord, Ontario.",
    services: ["Webdesign & -entwicklung", "Technische Architektur"],
    role: "Projektleitung, technische Architektur & Full-Stack-Umsetzung im Team.",
    result: "Schnell ladender, mobile-optimierter Praxisauftritt mit klaren Online-Anfragen und lokaler SEO-Sichtbarkeit.",
    tech: "Next.js, React, TypeScript, Tailwind CSS",
  },
  "plastic-surgery-exams": {
    kind: "Web-Plattform", region: "",
    summary: "Interaktive Online-Fragenbank und Prüfungsvorbereitungsplattform für FRCS (Plast) und EBOPRAS.",
    services: ["Systemarchitektur", "Datenbankdesign", "Betrieb"],
    role: "Projektleitung, Systemarchitektur, Datenbankdesign & Betrieb, persönlich umgesetzt.",
    result: "Zuverlässig betriebene Lern- und Prüfungsplattform für strukturierte Vorbereitung und Fortschrittskontrolle.",
    tech: "React, Node.js, PostgreSQL, Cloud-Hosting",
  },
  "nasim-laser": {
    kind: "Beauty & Laser-Studio", region: "Maple, Ontario (Kanada)",
    summary: "Webauftritt für ein Laser- und Beauty-Studio mit Behandlungsübersicht, Online-Shop, Standortseiten und Terminbuchung.",
    services: ["Webdesign & -entwicklung"], ...none, role: "Umsetzung im Team.",
  },
  "york-rehab-clinic": {
    kind: "Physiotherapie & Rehabilitation", region: "Richmond Hill, Ontario (Kanada)",
    summary: "Mehrseitiger Praxisauftritt mit Leistungsseiten für Physiotherapie, Osteopathie und Massage, Blog, Produkten und Online-Terminbuchung.",
    services: ["Webdesign & -entwicklung", "Content-Erstellung", "SEO & Optimierung"], ...none, role: "Umsetzung im Team.",
  },
  "dentistry-on-mosley": {
    kind: "Zahnarztpraxis", region: "Kanada",
    summary: "Online-Auftritt einer Zahnarztpraxis, der Leistungen und Team vorstellt und eine schnelle Terminanfrage ermöglicht.",
    services: ["Webdesign & -entwicklung", "Content-Erstellung"], ...none, role: "Umsetzung im Team.",
  },
  "arc-net-uae": {
    kind: "IT & Call-Center-Lösungen", region: "Dubai, VAE",
    summary: "Unternehmenswebsite für einen IT-Anbieter: KI-gestütztes Call-Center, Individualsoftware und IT-Infrastruktur, mit direktem Kontakt per Anruf und WhatsApp.",
    services: ["Webdesign & -entwicklung"], ...none, role: "Umsetzung im Team.",
  },
  "green-designers-group": {
    kind: "Aquarien- & Pflanzen-Shop", region: "",
    summary: "Plattform für Aquarien und Aquascaping-Pflanzen: Produkte vorstellen, Beispiele zeigen und die Auswahl einfach machen.",
    services: ["Webdesign & -entwicklung"], ...none, role: "Umsetzung im Team.",
  },
  "york-wellness-clinic": {
    kind: "Wellness- & Therapie-Klinik", region: "Richmond Hill, Ontario (Kanada)",
    summary: "Webauftritt einer Klinik für Physiotherapie, Massage und weitere Therapieangebote.",
    services: ["Webdesign & -entwicklung"], ...none, role: "Umsetzung im Team.",
  },
  "al-insaf": {
    kind: "Anwaltskanzlei", region: "Dubai, VAE",
    summary: "Seriöser Auftritt einer Kanzlei mit Tätigkeitsbereichen, Team und Kontaktwegen für Unternehmen in den VAE.",
    services: ["Webdesign & -entwicklung"], ...none, role: "Umsetzung im Team.",
  },
  "universal-truck": {
    kind: "Transport & Logistik", region: "Dubai, VAE",
    summary: "Website für ein Transportunternehmen mit Leistungsübersicht, Sendungsverfolgung und Angebotsanfrage.",
    services: ["Webdesign & -entwicklung"], ...none, role: "Umsetzung im Team.",
  },
  "york-wellness-aesthetics": {
    kind: "Ästhetik & Wellness", region: "Kanada",
    summary: "Webauftritt für ein Ästhetik- und Wellness-Angebot mit Behandlungsübersicht und Kontaktmöglichkeiten.",
    services: ["Webdesign & -entwicklung"], ...none, role: "Umsetzung im Team.",
  },
};

const textEn: Record<string, Text> = {
  "phoenix-physio": {
    kind: "Healthcare & Practice Website", region: "Concord, Ontario (Canada)",
    summary: "Modern web presence and appointment experience for a physiotherapy clinic on Rutherford Rd in Concord, Ontario.",
    services: ["Web design & development", "Technical architecture"],
    role: "Project lead, technical architecture & full-stack implementation, in a team.",
    result: "Fast-loading, mobile-first clinic website with streamlined online inquiries and local SEO visibility.",
    tech: "Next.js, React, TypeScript, Tailwind CSS",
  },
  "plastic-surgery-exams": {
    kind: "EdTech Web Platform", region: "",
    summary: "Interactive online question bank and exam preparation platform for FRCS (Plast) and EBOPRAS candidates.",
    services: ["System architecture", "Database design", "Operations"],
    role: "Project lead, system architecture, database design & operations, delivered personally.",
    result: "Reliably operated exam simulation platform supporting structured assessments and progress tracking.",
    tech: "React, Node.js, PostgreSQL, Cloud Hosting",
  },
  "nasim-laser": {
    kind: "Beauty & laser studio", region: "Maple, Ontario (Canada)",
    summary: "Website for a laser and beauty studio with treatment overview, online shop, location pages and appointment booking.",
    services: ["Web design & development"], ...none, role: "Delivered in a team.",
  },
  "york-rehab-clinic": {
    kind: "Physiotherapy & rehabilitation", region: "Richmond Hill, Ontario (Canada)",
    summary: "Multi-page clinic website with service pages for physiotherapy, osteopathy and massage, a blog, products and online booking.",
    services: ["Web design & development", "Content production", "SEO & optimisation"], ...none, role: "Delivered in a team.",
  },
  "dentistry-on-mosley": {
    kind: "Dental practice", region: "Canada",
    summary: "Online presence of a dental practice presenting services and team and making appointment requests quick.",
    services: ["Web design & development", "Content production"], ...none, role: "Delivered in a team.",
  },
  "arc-net-uae": {
    kind: "IT & call-centre solutions", region: "Dubai, UAE",
    summary: "Company website for an IT provider: AI-powered call centre, custom software and IT infrastructure, with direct contact by call and WhatsApp.",
    services: ["Web design & development"], ...none, role: "Delivered in a team.",
  },
  "green-designers-group": {
    kind: "Aquarium & plant shop", region: "",
    summary: "Platform for aquariums and aquascaping plants: presenting products, showing examples and making selection simple.",
    services: ["Web design & development"], ...none, role: "Delivered in a team.",
  },
  "york-wellness-clinic": {
    kind: "Wellness & therapy clinic", region: "Richmond Hill, Ontario (Canada)",
    summary: "Website for a clinic offering physiotherapy, massage and further therapy services.",
    services: ["Web design & development"], ...none, role: "Delivered in a team.",
  },
  "al-insaf": {
    kind: "Law firm", region: "Dubai, UAE",
    summary: "Professional website for a law firm with practice areas, team and contact options for businesses in the UAE.",
    services: ["Web design & development"], ...none, role: "Delivered in a team.",
  },
  "universal-truck": {
    kind: "Transport & logistics", region: "Dubai, UAE",
    summary: "Website for a transport company with service overview, shipment tracking and quote requests.",
    services: ["Web design & development"], ...none, role: "Delivered in a team.",
  },
  "york-wellness-aesthetics": {
    kind: "Aesthetics & wellness", region: "Canada",
    summary: "Website for an aesthetics and wellness offering with treatment overview and contact options.",
    services: ["Web design & development"], ...none, role: "Delivered in a team.",
  },
};

const build = (texts: Record<string, Text>): Reference[] => refData.map((b) => ({ ...b, ...texts[b.id], cover: covers[b.id] }));

export const trust: Record<Locale, TrustCopy> = {
  de: {
    eyebrow: "Referenzen",
    title: "Projekte, die online laufen.",
    lead: "Eine Auswahl aus meiner Arbeit, von Praxis-Websites bis zu spezialisierten Web-Plattformen. Wählen Sie ein Projekt: Sie sehen Details und können die Website live in einem Browserfenster ansehen. Bei jedem Projekt steht, ob ich es selbst umgesetzt oder im Team erarbeitet habe.",
    labels: {
      role: "Meine Rolle", result: "Ergebnis", tech: "Technik", services: "Leistungen", region: "Region", visit: "Website öffnen", quote: "Kundenstimme",
      details: "Projekt ansehen", count: "Projekt", liveBadge: "Vorschau",
      origin: { self: "Eigene Umsetzung", team: "Teamprojekt" },
      categories: { health: "Gesundheit & Praxis", beauty: "Beauty & Ästhetik", business: "Unternehmen & Dienstleister", education: "Bildung & Plattformen", shop: "Shop" },
      countries: { ca: "Kanada", ae: "Vereinigte Arabische Emirate" },
      filterAll: "Alle", filterLabel: "Referenzen nach Branche filtern", resultsCount: "Projekte angezeigt",
      home: "Start", allRefs: "Alle Referenzen", breadcrumb: "Seitenpfad", client: "Kunde", field: "Branche", country: "Land", implementation: "Umsetzung",
      ask: "Ähnliches Projekt anfragen", about: "Über das Projekt", whatWeDid: "Leistungen im Projekt", prev: "Vorheriges Projekt", next: "Nächstes Projekt",
      related: "Weitere Referenzen", relatedLead: "Weitere Projekte, die Sie interessieren könnten.",
      live: {
        title: "Live-Ansicht", load: "Live-Ansicht laden",
        consent: "Beim Laden wird {host} direkt von dessen Server in Ihrem Browser geöffnet. Dabei wird u. a. Ihre IP-Adresse übertragen, und die Seite kann Cookies setzen. Es gilt die Datenschutzerklärung des Betreibers. Ohne Ihre Zustimmung passiert nichts.",
        notEmbeddable: "Diese Website erlaubt keine Einbettung in andere Seiten. Öffnen Sie die Live-Seite in einem neuen Tab.",
        loadHint: "Lädt die Seite nicht oder wirkt abgeschnitten? Öffnen Sie sie in einem neuen Tab.",
        reload: "Neu laden", fullscreen: "Vollbild", exitFullscreen: "Vollbild beenden", open: "In neuem Tab öffnen",
        devices: "Gerätegröße", desktop: "Desktop", tablet: "Tablet", mobile: "Mobil",
        toolbar: "Werkzeuge der Ansicht", frameTitle: "Live-Ansicht von",
        tabPreview: "Vorschau", tabLive: "Live", shotHint: "Startseite, zum Durchblättern scrollen", shotNote: "Vorschaubild der Startseite. Die Live-Ansicht zeigt den aktuellen Stand.", liveNote: "Live-Ansicht der Kunden-Website",
      },
    },
    quote: "",
    refs: build(textDe),
    team: {
      eyebrow: "Team",
      title: "Verstärkung durch mein Team: Niso Web",
      text: "Für größere Web-Projekte arbeite ich mit meinem eingespielten Engineering- und Design-Team bei Niso Web zusammen, das auf maßgeschneidertes UI/UX-Design, technisches SEO und skalierbare Webplattformen spezialisiert ist.",
      points: [
        "Skalierbare Kapazität für komplexe Web- und Plattformprojekte",
        "UI/UX-Design, technisches SEO und Full-Stack-Umsetzung aus einer Hand",
        "Ein verantwortlicher Ansprechpartner in Deutschland: Masoud Roosta",
      ],
      visit: "Niso Web ansehen",
      url: "https://nisoweb.com/",
      host: "nisoweb.com",
      note: "Alle architektonischen Entscheidungen, Code-Reviews, Sicherheitsstandards und die direkte Kommunikation bleiben bei mir in Deutschland – so erhalten Sie erweiterte Umsetzungskapazität mit einem einzigen, verantwortlichen Ansprechpartner.",
    },
  },
  en: {
    eyebrow: "References",
    title: "Projects that are live.",
    lead: "Selected work from clinic websites to specialised web platforms. Choose a project to see details and view the website live in a browser window. Each project states whether I delivered it myself or worked on it in a team.",
    labels: {
      role: "My role", result: "Outcome", tech: "Tech stack", services: "Services", region: "Region", visit: "Open website", quote: "Client feedback",
      details: "View project", count: "Project", liveBadge: "Preview",
      origin: { self: "Delivered personally", team: "Team project" },
      categories: { health: "Health & clinics", beauty: "Beauty & aesthetics", business: "Companies & services", education: "Education & platforms", shop: "Shop" },
      countries: { ca: "Canada", ae: "United Arab Emirates" },
      filterAll: "All", filterLabel: "Filter references by industry", resultsCount: "projects shown",
      home: "Home", allRefs: "All references", breadcrumb: "Breadcrumb", client: "Client", field: "Industry", country: "Country", implementation: "Delivery",
      ask: "Request a similar project", about: "About the project", whatWeDid: "Services in this project", prev: "Previous project", next: "Next project",
      related: "More references", relatedLead: "More projects you might find interesting.",
      live: {
        title: "Live view", load: "Load live view",
        consent: "Loading opens {host} directly from its own server in your browser. This transmits, among other things, your IP address, and the site may set cookies. The operator’s privacy policy applies. Nothing happens without your consent.",
        notEmbeddable: "This website does not allow embedding in other pages. Open the live site in a new tab.",
        loadHint: "Page not loading or looks cut off? Open it in a new tab.",
        reload: "Reload", fullscreen: "Fullscreen", exitFullscreen: "Exit fullscreen", open: "Open in new tab",
        devices: "Device size", desktop: "Desktop", tablet: "Tablet", mobile: "Mobile",
        toolbar: "View tools", frameTitle: "Live view of",
        tabPreview: "Preview", tabLive: "Live", shotHint: "Homepage, scroll to browse", shotNote: "Preview image of the homepage. The live view shows the current state.", liveNote: "Live view of the client website",
      },
    },
    quote: "",
    refs: build(textEn),
    team: {
      eyebrow: "Extended Capacity",
      title: "Backed by My Dedicated Web Team: Niso Web",
      text: "For larger web and platform initiatives, I collaborate with my established engineering and design team at Niso Web, specializing in custom UI/UX design, technical SEO, and scalable web applications.",
      points: [
        "Scalable engineering capacity for complex web platforms",
        "End-to-end UI/UX design, technical SEO & full-stack delivery",
        "One accountable point of contact in Germany: Masoud Roosta",
      ],
      visit: "Visit Niso Web",
      url: "https://nisoweb.com/",
      host: "nisoweb.com",
      note: "All architectural decisions, code reviews, security standards, and client communications remain directly with me in Germany—giving you enterprise delivery capacity with a single, accountable German-based point of contact.",
    },
  },
};
