import { absoluteUrl, siteConfig } from "./site";
import { whatsappUrl } from "@/lib/leads/message";

/**
 * Google review link from Google Business Profile → "Ask for reviews" /
 * "Share review form" (looks like https://g.page/r/XXXX/review).
 * TODO(owner): paste it here. Until then /review opens the business on Google.
 */
export const googleReviewUrl: string | null = null;

const googleBusinessSearch = `https://www.google.com/search?q=${encodeURIComponent(
  `${siteConfig.name} Mahim Mumbai`,
)}`;

export function reviewTarget(): string {
  return googleReviewUrl ?? googleBusinessSearch;
}

const waFrom = (where: string) =>
  whatsappUrl(`Hello ${siteConfig.name}, I want to sell scrap. (Scanned the QR on your ${where})`);

/**
 * Short links for print (QR codes on the shop board, pamphlets, visiting
 * cards). Each lives at /go/{slug}, so the printed QR never has to change even
 * if the target does. WhatsApp targets say where the customer came from.
 */
export const goLinks = {
  board: { label: "Shop board", target: waFrom("shop board") },
  pamphlet: { label: "Pamphlet / flyer", target: waFrom("pamphlet") },
  card: { label: "Visiting card", target: waFrom("visiting card") },
  site: { label: "Website (from print)", target: absoluteUrl("/?utm_source=print&utm_medium=qr") },
  review: { label: "Google review", target: reviewTarget() },
} as const;

export type GoSlug = keyof typeof goLinks;
