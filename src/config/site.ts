/**
 * CENTRAL BUSINESS CONFIGURATION — the single source of truth for every
 * business fact shown on the website.
 *
 * Rules:
 * - Never invent values. Anything unknown stays `null` / empty and is marked TODO.
 * - Components must read business details from here, never hardcode them.
 * - Features that depend on a missing value (address → map + LocalBusiness
 *   schema, email → mailto links, service areas → PSEO pages) switch
 *   themselves off automatically while the value is missing.
 */

export type DayOfWeek = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";

/** One opening-hours rule. Times are 24-hour "HH:MM" (used for display and schema.org). */
export type BusinessHours = {
  /** Short label shown to visitors, e.g. "Mon–Sat". */
  label: string;
  days: DayOfWeek[];
  opens: string;
  closes: string;
}[];

export type PostalAddress = {
  streetAddress: string;
  locality: string;
  region: string;
  postalCode: string;
  country: "IN";
};

export type SiteConfig = {
  name: string;
  legalName: string | null;
  /** Name on the shop board, if different from the brand. Emitted as schema alternateName. */
  shopName: string | null;
  /** Year the shop was established. Drives "Since …" and years-in-business copy. */
  foundedYear: number | null;
  tagline: string;
  description: string;
  /** Canonical origin. Overridden by NEXT_PUBLIC_SITE_URL at build time. */
  url: string;
  locale: string;
  contact: {
    /** E.164 without "+", used for wa.me links. */
    whatsapp: string;
    /** E.164 with "+", used for tel: links. */
    phone: string;
    /** Human-readable phone for display. */
    phoneDisplay: string;
    email: string | null;
    /** Additional phone numbers shown on the contact page. */
    altPhones: { phone: string; display: string }[];
  };
  address: PostalAddress | null;
  /** Shop pin from Google Maps (owner-provided). Emitted as schema GeoCoordinates. */
  geo: { latitude: number; longitude: number } | null;
  primaryCity: string | null;
  businessHours: BusinessHours | null;
  gstin: string | null;
  socialLinks: Partial<Record<"facebook" | "instagram" | "linkedin" | "youtube" | "googleBusiness", string>>;
  /**
   * Commitments the owner must confirm before launch. They are shown in the
   * "Why Shree Hanuman Mart" section, so each one must be true in practice.
   */
  commitments: { title: string; body: string }[];
  /** Short promises about every pickup, shown in trust sections, quick answers and llms.txt. */
  pickupPromises: string[];
  /** Pickup timing promise shown beside the main quote and WhatsApp buttons. */
  pickupTiming: string;
  /**
   * Plain-language description of where the business collects from, shown on
   * the homepage and contact page. Keep it null until confirmed; the site then
   * asks visitors to share their PIN code instead of listing areas.
   */
  coverageSummary: string | null;
  /** Minimum load for pickups outside the core area (owner-confirmed). */
  minLoadOutsideCore: string;
  compliance: {
    /**
     * Registration/authorisation under the E-Waste (Management) Rules, 2022,
     * exactly as it should be displayed. While null, e-waste copy never implies
     * authorisation and asks visitors to check with the business first.
     */
    eWasteRegistration: string | null;
  };
  /** Legal pages: last reviewed date (ISO). */
  legalLastUpdated: string;
  /** Last material content update (ISO). Shown as "Updated …" and used in the sitemap. */
  contentUpdated: string;
};

const PICKUP_TIMING = "Pickup date fixed with you when you book — usually within a day or two";

export const siteConfig: SiteConfig = {
  name: "Shree Hanuman Mart",
  legalName: null, // TODO(owner): registered legal entity name, if different.
  // From the shop board and Justdial listing (Year of Establishment: 1998), provided by the owner.
  shopName: "Shree Hanuman Metal & Paper Mart",
  foundedYear: 1998,
  tagline: "Bulk scrap buying and complete clearance",
  description:
    "Shree Hanuman Mart buys bulk scrap, clears godowns, offices, shops and homes, and dismantles hotel, office and bungalow interiors. Quote on WhatsApp or phone.",
  // Primary domain (bought Nov 2026). shreehanumanmart.org and .online redirect here at the DNS/Vercel level.
  url: "https://www.shreehanumanmart.com",
  locale: "en_IN",
  contact: {
    whatsapp: "919821816308",
    // TODO(owner): confirm that calls should go to the same number as WhatsApp.
    phone: "+919821816308",
    phoneDisplay: "+91 98218 16308",
    email: "shreehanumanmart@gmail.com",
    // Backup only: shown as "not reachable? call…" on the contact page and footer. The main number stays everywhere else.
    altPhones: [{ phone: "+919819027767", display: "+91 98190 27767" }],
  },
  // Shop address as printed on the shop board.
  address: {
    streetAddress: "Shop No. 1, Mogal Lane, Opp. United Industrial Estate, Mahim (West)",
    locality: "Mumbai",
    region: "Maharashtra",
    postalCode: "400016",
    country: "IN",
  },
  // Google Maps pin of the shop, provided by the owner on 2026-12-08.
  geo: { latitude: 19.0310721, longitude: 72.8458303 },
  primaryCity: "Mumbai",
  // Confirmed by the owner on 30 Nov 2026 (same as the Google Business Profile).
  businessHours: [
    { label: "Mon–Sat", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "20:00" },
    { label: "Sunday", days: ["Sunday"], opens: "09:00", closes: "18:00" },
  ],
  gstin: null, // TODO(owner): GSTIN, if it should be displayed.
  // Instagram, Facebook and the verified Google Business Profile.
  socialLinks: {
    instagram: "https://www.instagram.com/shreehanumanmart/",
    facebook: "https://www.facebook.com/shreehanumanmart/",
    // Google Business Profile, verified 2026-12-03.
    googleBusiness: "https://g.page/r/CRWjl958zi7OEAI",
  },
  // TODO(owner): confirm each commitment below reflects how the business operates.
  commitments: [
    {
      title: "A quotation before anything moves",
      body: "You share the material, quantity and location. We come back with a quotation, and collection is planned only once you accept it.",
    },
    {
      title: "Mixed loads in one enquiry",
      body: "Metal, paper, plastic, furniture and machinery can be listed together. You do not need a separate buyer for each material.",
    },
    {
      title: "Free pickup, planned around your site",
      body: "Pickup from your home or workplace is free on order. Tell us your preferred date and any access limits such as loading hours, lift use or vehicle restrictions, and we plan around them.",
    },
    {
      title: "Straight answers on what we can take",
      body: "If an item needs a specialist or regulated channel, such as some categories of e-waste, we say so up front instead of collecting it anyway.",
    },
  ],
  // Confirmed by the owner on 2026-11-30: all of Mumbai, core area Lower Parel to Khar Road.
  // Thane, Navi Mumbai and Bhiwandi added on 2026-12-03 (owner: "our team works there too").
  // Reviewed with the owner on 2026-12-03: pickup is sometimes delayed when staff are short, so no same-day promise.
  pickupPromises: [
    "Free pickup from home or workplace, on order",
    "Weighed on a digital scale in front of you",
    "Paid on the spot — cash or UPI",
    PICKUP_TIMING,
  ],
  pickupTiming: PICKUP_TIMING,
  coverageSummary:
    "We collect across Mumbai — South Mumbai, the Western, Central and Harbour line suburbs — and in Thane, Navi Mumbai and Bhiwandi, with Lower Parel to Khar Road as our core area. Outside the core area we collect loads worth ₹5,000 or more. Somewhere else nearby? Send your PIN code and we will confirm.",
  minLoadOutsideCore: "₹5,000",
  compliance: {
    eWasteRegistration: null, // TODO(owner): e-waste registration details, only if held.
  },
  legalLastUpdated: "2026-12-27",
  contentUpdated: "2026-11-30",
};

/** Resolved canonical origin (env override, no trailing slash). */
export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const base = fromEnv && /^https?:\/\//.test(fromEnv) ? fromEnv : siteConfig.url;
  return base.replace(/\/+$/, "");
}

export const whatsappBaseUrl = `https://wa.me/${siteConfig.contact.whatsapp}`;

export function absoluteUrl(path = "/"): string {
  return `${getSiteUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Whole years in business, or null when the founding year is unknown. */
export function yearsInBusiness(now: Date = new Date()): number | null {
  return siteConfig.foundedYear ? now.getFullYear() - siteConfig.foundedYear : null;
}

/** Single-line postal address for display, or null. */
export function addressLine(): string | null {
  const a = siteConfig.address;
  return a ? `${a.streetAddress}, ${a.locality} ${a.postalCode}` : null;
}

/** Google Maps search link for the shop address. */
export function mapsUrl(): string | null {
  const a = siteConfig.address;
  if (!a) return null;
  const q = [siteConfig.shopName, a.streetAddress, a.locality, a.postalCode].filter(Boolean).join(", ");
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

/** Google Maps listing of the shop: the Business Profile link, else a Maps search for the address. */
export function directionsUrl(): string | null {
  return siteConfig.socialLinks.googleBusiness ?? mapsUrl();
}

/** Keyless Google Maps embed for the shop address (iframe src), or null without an address. */
export function mapsEmbedUrl(): string | null {
  const a = siteConfig.address;
  if (!a) return null;
  const q = [siteConfig.name, a.streetAddress, a.locality, a.postalCode].join(", ");
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`;
}

/** "09:00" → "9:00 AM", "20:00" → "8:00 PM". */
export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** Opening hours as display lines, e.g. ["Mon–Sat: 9:00 AM – 8:00 PM", "Sunday: 9:00 AM – 6:00 PM"]. */
export function hoursLines(): string[] {
  return (siteConfig.businessHours ?? []).map((h) => `${h.label}: ${formatTime(h.opens)} – ${formatTime(h.closes)}`);
}

export const SOCIAL_LABELS: Record<keyof typeof siteConfig.socialLinks, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
  linkedin: "LinkedIn",
  googleBusiness: "Google",
};

/** Active social profile links with display labels. */
export function socialEntries(): { key: keyof typeof SOCIAL_LABELS; label: string; url: string }[] {
  return Object.entries(siteConfig.socialLinks)
    .filter((e): e is [keyof typeof SOCIAL_LABELS, string] => Boolean(e[1]))
    .map(([key, url]) => ({ key, label: SOCIAL_LABELS[key], url }));
}

/** Business directory listings emitted in RecyclingCenter sameAs and the footer. */
export const directoryLinks: { label: string; url: string }[] = [
  { label: "IndiaMART", url: "https://www.indiamart.com/shree-hanuman-metal-paper-mart/" },
  { label: "Justdial", url: "https://www.justdial.com/Mumbai/Shree-Hanuman-Mart-Near-Mahim-Station-Mahim/022PXX22-XX22-261210220903-Y9Z1_BZDET" },
  { label: "Sulekha", url: "https://www.sulekha.com/hanuman-metal-paper-mart-mahim-mumbai-contact-address" },
  // { label: "TradeIndia", url: "TRADEINDIA_LINK" },
];
