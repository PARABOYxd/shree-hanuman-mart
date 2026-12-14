import type { ImageRef } from "./catalog";

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  /** Shorter <title> when `title` (also the H1) runs past 60 characters. */
  metaTitle?: string;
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
