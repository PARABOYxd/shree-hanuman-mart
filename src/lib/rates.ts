import { MAX_AGE_DAYS, scrapRates, type RateItem } from "@/data/rates";

export type ResolvedRateItem = Omit<RateItem, "min" | "max"> & {
  min: number;
  max: number;
};

const DEFAULT_MIN_RATIO = 0.72;

/**
 * Given a single daily top rate (e.g. Copper ₹700/kg), returns a clean
 * approximate range (e.g. ₹500–₹700/kg) rounded to an intuitive step so
 * area, grade and lot-size differences are communicated clearly upfront.
 */
export function computeRateRange(topRate: number, minRatio = DEFAULT_MIN_RATIO): { min: number; max: number } {
  const safeTop = Math.max(0, Math.round(topRate));
  const clampedRatio = Math.min(1, Math.max(0.1, minRatio));
  const step = safeTop >= 200 ? 10 : safeTop >= 50 ? 5 : 1;
  const rawMin = safeTop * clampedRatio;
  const min = Math.min(safeTop, Math.max(0, Math.round(rawMin / step) * step));
  return { min, max: safeTop };
}

export function resolveRateRange(item: RateItem): { min: number; max: number } {
  if (typeof item.min === "number" && typeof item.max === "number") {
    return { min: Math.min(item.min, item.max), max: Math.max(item.min, item.max) };
  }
  if (typeof item.topRate === "number") {
    return computeRateRange(item.topRate, item.minRatio);
  }
  return { min: 0, max: 0 };
}

/** Rates are published only when present and recent. */
export function getPublishedRates(
  data: { updatedAt: string | null; items: RateItem[] } = scrapRates,
  now: Date = new Date(),
): { updatedAt: string; items: ResolvedRateItem[] } | null {
  if (!data.updatedAt || data.items.length === 0) return null;
  const updated = new Date(`${data.updatedAt}T00:00:00Z`);
  if (Number.isNaN(updated.getTime())) return null;
  const ageDays = (now.getTime() - updated.getTime()) / 86_400_000;
  if (ageDays > MAX_AGE_DAYS || ageDays < -1) return null;
  const resolved = data.items
    .map((item) => ({ ...item, ...resolveRateRange(item) }))
    .filter((item) => item.max > 0);
  if (resolved.length === 0) return null;
  return { updatedAt: data.updatedAt, items: resolved };
}

/** Distinct material slugs that currently have published indicative rates. */
export function getPublishedRateMaterialSlugs(
  data: { updatedAt: string | null; items: RateItem[] } = scrapRates,
  now: Date = new Date(),
): string[] {
  const rates = getPublishedRates(data, now);
  if (!rates) return [];
  return [...new Set(rates.items.map((i) => i.materialSlug))];
}

/** Indicative rate rows for a single material slug, or null when unpublished/absent. */
export function getPublishedRatesForMaterial(
  materialSlug: string,
  data: { updatedAt: string | null; items: RateItem[] } = scrapRates,
  now: Date = new Date(),
): { updatedAt: string; items: ResolvedRateItem[] } | null {
  const rates = getPublishedRates(data, now);
  if (!rates) return null;
  const items = rates.items.filter((i) => i.materialSlug === materialSlug);
  return items.length ? { updatedAt: rates.updatedAt, items } : null;
}

export const formatInr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/**
 * Whether an internal link is safe to render: /scrap-rates pages only exist
 * while rates are published, so links to them are dropped when rates are stale.
 */
export function isLiveHref(
  href: string,
  data: { updatedAt: string | null; items: RateItem[] } = scrapRates,
  now: Date = new Date(),
): boolean {
  const m = href.match(/^\/scrap-rates(?:\/([^/?#]+))?/);
  if (!m) return true;
  return m[1] ? getPublishedRateMaterialSlugs(data, now).includes(m[1]) : getPublishedRates(data, now) !== null;
}

type RateData = { updatedAt: string | null; items: RateItem[] };

/**
 * Today's range for a material as display text, e.g. "₹10–₹13", taken from its
 * first (headline) grade. Null when rates are stale or the material has none.
 */
export function rateRangeLabel(materialSlug: string, data: RateData = scrapRates, now: Date = new Date()): string | null {
  const rates = getPublishedRatesForMaterial(materialSlug, data, now);
  const r = rates?.items[0];
  if (!r) return null;
  return r.min === r.max ? formatInr(r.min) : `${formatInr(r.min)}–${formatInr(r.max)}`;
}

/**
 * Fills "{range}" and "{date}" in a copy template with live rate data, so
 * content files never hold a rupee amount. Null when no live rate exists.
 */
export function fillRateTemplate(
  template: string,
  materialSlug: string,
  formatDate: (iso: string) => string,
  data: RateData = scrapRates,
  now: Date = new Date(),
): string | null {
  const range = rateRangeLabel(materialSlug, data, now);
  const rates = getPublishedRates(data, now);
  if (!range || !rates) return null;
  return template.replaceAll("{range}", range).replaceAll("{date}", formatDate(rates.updatedAt));
}

/** First filled template that fits within maxLength (titles), or null. */
export function pickRateTitle(
  templates: string[],
  materialSlug: string,
  formatDate: (iso: string) => string,
  maxLength: number,
  data: RateData = scrapRates,
  now: Date = new Date(),
): string | null {
  for (const t of templates) {
    const filled = fillRateTemplate(t, materialSlug, formatDate, data, now);
    if (filled && filled.length <= maxLength) return filled;
  }
  return null;
}
