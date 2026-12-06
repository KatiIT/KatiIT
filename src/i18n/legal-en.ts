import type { LegalDoc } from "./types";

const imprint: LegalDoc = {
  title: "Legal Notice (Impressum)",
  notice: "Information pursuant to Section 5 DDG (German Digital Services Act).",
  updated: "Last updated: November 2026",
  sections: [
    {
      heading: "Provider / Responsible Party",
      paragraphs: [
        "Masoud Roosta",
        "Freelance IT Engineer & Consultant (KatiIT)",
        "Velsenstraße 2",
        "51469 - Bergisch Gladbach, Germany",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        "Email: mr@katiit.com",
        "Phone: +4915510204397",
      ],
    },
    {
      heading: "Nature of Activity",
      paragraphs: [
        "Freelance activity in IT engineering, software development, and digital consulting (not registered in the commercial register / Handelsregister).",
      ],
    },
  ],
};

const privacy: LegalDoc = {
  title: "Privacy Policy",
  notice: "Privacy information pursuant to the GDPR.",
  updated: "Last updated: November 2026",
  sections: [
    {
      heading: "1. Controller",
      paragraphs: [
        "The controller within the meaning of the General Data Protection Regulation (GDPR / DSGVO) is:",
        "Masoud Roosta – KatiIT",
        "Velsenstraße 2, 51469 - Bergisch Gladbach, Germany",
        "Email: mr@katiit.com",
        "Phone: +4915510204397",
      ],
    },
    {
      heading: "2. Hosting and Server Log Files",
      paragraphs: [
        "This website is hosted by IONOS SE (Elgendorfer Str. 57, 56410 Montabaur, Germany). When you access this website, IONOS automatically collects technical data (such as IP address, date and time of access, browser type, operating system, and referrer URL) in server log files to ensure the secure and reliable operation of the website (Art. 6(1)(f) GDPR). The servers are located in data centers within Germany or the European Union. The log files are automatically deleted or anonymized after no more than 7 to 14 days.",
      ],
    },
    {
      heading: "3. Self-Hosted Fonts",
      paragraphs: [
        "This website uses locally hosted fonts (such as Inter and JetBrains Mono). No connection is made to third-party servers solely to load these fonts.",
      ],
    },
    {
      heading: "4. Contact and Appointment Booking (Cal.com)",
      paragraphs: [
        "If you contact us by email (also via mail servers operated by IONOS SE) or book an appointment via Cal.com, your details are processed to handle your inquiry or schedule the appointment (Art. 6(1)(b) or Art. 6(1)(f) GDPR). Cal.com is only embedded after your explicit consent (Art. 6(1)(a) GDPR). Your inquiry data is deleted once your matter has been finally resolved and no statutory retention obligations apply.",
      ],
    },
    {
      heading: "5. Live View of Reference Websites",
      paragraphs: [
        "On the detail pages of the references, the respective client website can be embedded as a live view. The reference overview and the preview view of the detail pages use only images stored on this server; no data is transmitted to third parties. The actual website is embedded only after you have allowed the “Live view on the reference detail pages” in the privacy notice or explicitly clicked “Load live view” on the detail page (Art. 6(1)(a) GDPR). Only then does your browser connect to the server of that website; this transmits, among other things, your IP address, and the website may set cookies or load its own services. The operator of the respective website is responsible for this processing and its privacy policy applies. Without your consent, no connection is made; you can instead open the site in a new tab via the link. You can change your choice at any time via “Privacy settings” in the footer.",
      ],
    },
    {
      heading: "6. Your Rights as a Data Subject",
      paragraphs: [
        "Under the GDPR, you have in particular the right of access, rectification, erasure, restriction of processing, data portability, and objection to processing (Arts. 15–21 GDPR), as well as the right to withdraw any consent given with effect for the future. You also have the right to lodge a complaint with a competent data protection supervisory authority.",
      ],
    },
  ],
};

export const legalEn = { imprint, privacy };
