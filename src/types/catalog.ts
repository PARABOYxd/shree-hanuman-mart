import type { ScrapCategory, JobType, BusinessType } from "@/schemas/lead.schema";

export type ImageRef = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Faq = {
  question: string;
  answer: string;
  relatedLink?: ContentLink;
};

export type ContentLink = {
  href: string;
  label: string;
};

/** A free-form page section: heading, paragraphs, an optional list and internal links. */
export type ContentSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  links?: ContentLink[];
};

export type Step = {
  title: string;
  body: string;
};

export type FormKind = "bulk" | "property";

export type Service = {
  slug: string;
  name: string;
  /** Canonical URL when another page covers the same intent; the page is then left out of the sitemap. */
  canonicalPath?: string;
  group: "buying" | "clearance" | "dismantling";
  /** One-line summary used in cards, listings and menus. */
  summary: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  image: ImageRef;
  audience: string[];
  accepts: string[];
  steps: Step[];
  faqs: Faq[];
  relatedServices: string[];
  relatedMaterials: string[];
  /** Up to three short facts shown as chips in the hero (e.g. "Own labour"). */
  highlights?: string[];
  /** "What we remove, area by area": one card per part of the property. */
  scope?: { area: string; items: string[] }[];
  /** What the client should arrange before the team arrives. */
  prepare?: string[];
  /** What the job does not include, stated plainly. */
  excluded?: string[];
  /** Extra block for whoever organises a large job (e.g. a society secretary), with a CTA to the quote form. */
  /** Dismantling jobs show the three settlement options unless the owner settles this job one way only. */
  hideSettlement?: boolean;
  committee?: { title: string; points: string[]; ctaLabel: string };
  form: FormKind;
  /** Pre-selected option in the enquiry form. */
  formDefaults?: {
    businessType?: BusinessType;
    scrapCategory?: ScrapCategory;
    jobType?: JobType;
  };
  /**
   * Publishing switch. When false the page 404s and disappears from
   * navigation and the sitemap. Set to false for any service the business
   * cannot currently deliver.
   */
  published: boolean;
};

export type Material = {
  slug: string;
  name: string;
  /** Everyday Hindi/Marathi/Hinglish names people search (e.g. Loha, Lokhand, Tamba). */
  localAliases?: string[];
  summary: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  image: ImageRef;
  examples: string[];
  foundIn: string[];
  bulkRequirements: string[];
  valuationFactors: string[];
  faqs: Faq[];
  relatedServices: string[];
  scrapCategory: ScrapCategory;
  /** Shown prominently when handling is regulated (e.g. e-waste). */
  regulatoryNote?: string;
  /** Extra sections on /materials/[slug] only (not on city pages). */
  extraSections?: ContentSection[];
  /**
   * Main /materials page only: today's rate in the <title> (templates with
   * {range}; the first that fits 60 characters wins) and a rate table at the
   * top listing these material slugs. Falls back to metaTitle when stale.
   */
  liveRate?: { titles: string[]; tableSlugs: string[] };
  /** Material-specific copy and FAQs for /scrap-rates/[slug]. */
  ratePage?: { sections: ContentSection[]; faqs: Faq[] };
  published: boolean;
};
