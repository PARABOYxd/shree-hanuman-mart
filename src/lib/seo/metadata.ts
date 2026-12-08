import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Must match the title template in the root layout. */
export const BRAND_SUFFIX = ` | ${siteConfig.name}`;
const MAX_TITLE = 65;

type PageMetaInput = {
  /** Page title without the brand suffix (the root layout template adds it). */
  title: string;
  description: string;
  /** Path beginning with "/", used for the canonical URL. */
  path: string;
  image?: { src: string; alt: string; width: number; height: number };
  /** Exclude from search results (thank-you, low-value or unpublished pages). */
  noindex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** Use the exact title, without the "| Shree Hanuman Mart" template. */
  absoluteTitle?: boolean;
  /** hreflang alternates, e.g. { "en-IN": "/", "hi-IN": "/hi" }. Must be reciprocal across the set. */
  languages?: Record<string, string>;
  /** Open Graph locale override (defaults to en_IN). */
  locale?: string;
};

/**
 * Builds consistent per-page metadata: canonical URL, Open Graph and Twitter.
 * Relative URLs resolve against `metadataBase`, set in the root layout.
 */
export function buildMetadata(input: PageMetaInput): Metadata {
  const { title, description, path, image, noindex, type = "website" } = input;
  const ogImages = image ? [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] : undefined;

  return {
    // Google shows about 60 characters. Drop the brand suffix when it would push the title past that.
    title: input.absoluteTitle || title.length + BRAND_SUFFIX.length > MAX_TITLE ? { absolute: title } : title,
    description,
    alternates: { canonical: path, ...(input.languages ? { languages: input.languages } : {}) },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type,
      url: path,
      title,
      description,
      siteName: siteConfig.name,
      locale: input.locale ?? siteConfig.locale,
      ...(ogImages ? { images: ogImages } : {}),
      ...(type === "article" && input.publishedTime
        ? { publishedTime: input.publishedTime, modifiedTime: input.modifiedTime ?? input.publishedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image.src] } : {}),
    },
  };
}
