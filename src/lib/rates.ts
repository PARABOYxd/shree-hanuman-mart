import { MAX_AGE_DAYS, scrapRates, type RateItem } from "@/data/rates";

/** Rates are published only when present and recent. */
export function getPublishedRates(
  data: { updatedAt: string | null; items: RateItem[] } = scrapRates,
  now: Date = new Date(),
): { updatedAt: string; items: RateItem[] } | null {
  if (!data.updatedAt || data.items.length === 0) return null;
  const updated = new Date(`${data.updatedAt}T00:00:00Z`);
  if (Number.isNaN(updated.getTime())) return null;
  const ageDays = (now.getTime() - updated.getTime()) / 86_400_000;
  if (ageDays > MAX_AGE_DAYS || ageDays < -1) return null;
  return { updatedAt: data.updatedAt, items: data.items };
}

export const formatInr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
