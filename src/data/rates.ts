/**
 * SCRAP RATES — owner-maintained.
 *
 * The /scrap-rates page (and its sitemap entry and links) only exists when
 * `items` is non-empty AND `updatedAt` is within MAX_AGE_DAYS of the build.
 * Stale rates take the page down automatically on the next deploy rather than
 * showing outdated prices.
 *
 * TODO(owner): fill in real indicative rates you are willing to quote and
 * update them regularly (redeploy after each update). Never copy another
 * dealer's rates.
 *
 * Example item:
 *   { materialSlug: "copper-scrap", grade: "Bare bright wire", min: 0, max: 0, unit: "kg" },
 */
export type RateItem = {
  /** Links the row to /materials/{slug}. */
  materialSlug: string;
  grade: string;
  /** Rupees per unit. */
  min: number;
  max: number;
  unit: "kg" | "tonne" | "piece";
};

export const MAX_AGE_DAYS = 14;

export const scrapRates: { updatedAt: string | null; items: RateItem[] } = {
  updatedAt: null, // e.g. "2026-12-01"
  items: [],
};
