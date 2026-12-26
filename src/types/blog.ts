import type { ContentLink, ImageRef } from "./catalog";

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  /** A sentence followed by internal links. Links to /scrap-rates are hidden while rates are unpublished. */
  | { type: "links"; text: string; links: ContentLink[] }
  /**
   * A sentence followed by today's indicative rate rows for one material, read
   * from the synced rates data at build time. Only `text` shows when rates are stale.
   */
  | { type: "rate"; text: string; materialSlug: string }
  /** Inline call to action: `text`, then WhatsApp and contact-page buttons. */
  | { type: "cta"; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  /** Shorter <title> when `title` (also the H1) runs past 60 characters. */
  metaTitle?: string;
  /**
   * Puts today's rate (from src/data/rates.ts) into the <title> and the first
   * sentence. Templates use {range} and {date}; no amounts live in content.
   * Falls back to metaTitle/title and no lead sentence when rates are stale.
   */
  liveRate?: { materialSlug: string; titles: string[]; lead: string };
  description: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  image: ImageRef;
  body: BlogBlock[];
  /** 3–5 one-line points shown in a "Key takeaways" box at the top. */
  takeaways?: string[];
  relatedServices: string[];
  relatedMaterials: string[];
  /** Articles must be reviewed for factual accuracy before publishing. */
  published: boolean;
};
