import type { Faq, FormKind } from "./catalog";

export type CoverageStatus = "confirmed" | "on-request" | "unverified";

export type City = {
  /** URL slug, lowercase and hyphenated, e.g. "navi-mumbai". Must be unique. */
  slug: string;
  name: string;
  state: string;
  /** Only "confirmed" cities can be published. */
  serviceCoverageStatus: CoverageStatus;
  /** Short description for listings and the meta description fallback. */
  description: string;
  /**
   * Genuine local information: industrial areas covered, typical lot types,
   * access notes, how pickups are scheduled. Paragraphs. Minimum length is
   * enforced by the publishing gate so thin pages are never generated.
   */
  localContent: string[];
  /** Areas, industrial estates or PIN code ranges actually served. */
  coveredAreas: string[];
  localFaqs: Faq[];
  published: boolean;
};

/**
 * A neighbourhood inside a city, usually named after its railway station.
 * East/West (or other sides) are sections on the same page — not separate
 * pages — so each URL carries enough unique local content to be useful.
 */
export type Locality = {
  citySlug: string;
  /** Unique within the city and must not clash with a service or material slug. */
  slug: string;
  name: string;
  /** Station the area is known by, e.g. "Khar Road". */
  station?: string;
  /** Grouping on the city page, e.g. "Western Line". */
  zone: string;
  /** Order along the zone (used for listing and "nearby areas" links). */
  order: number;
  sides: { name: string; places: string[] }[];
  /** Unique local paragraphs. Minimum length enforced by the publishing gate. */
  localContent: string[];
  faqs: Faq[];
  /** Core service area: listed first, linked from the homepage, higher sitemap priority. */
  featured?: boolean;
  /** Which quotation form fits the area best (residential areas → property). Defaults to "bulk". */
  form?: FormKind;
  coverageConfirmed: boolean;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
};

export type LocationService = {
  citySlug: string;
  serviceSlug: string;
  uniqueDescription: string[];
  localDetails: string[];
  coverageConfirmed: boolean;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
  faqs?: Faq[];
};

/**
 * One service or material in one neighbourhood, e.g. "AC scrap in Dadar".
 * URL: /service-areas/{city}/{locality}/{topic}. Every entry carries its own
 * local copy and FAQs — the publishing gate and a uniqueness test stop thin
 * or near-duplicate pages from being built.
 */
export type LocalityTopic = {
  citySlug: string;
  localitySlug: string;
  /** Slug of a published service or material. */
  topicSlug: string;
  h1: string;
  /** First paragraph is the hero intro. Unique to this page. */
  intro: string[];
  /** How the job works in this neighbourhood. Unique to this page. */
  local: string[];
  faqs: Faq[];
  published: boolean;
  seoTitle: string;
  seoDescription: string;
};

export type LocationMaterial = {
  citySlug: string;
  materialSlug: string;
  uniqueContent: string[];
  coverageConfirmed: boolean;
  published: boolean;
  seoTitle: string;
  seoDescription: string;
  faqs?: Faq[];
};
