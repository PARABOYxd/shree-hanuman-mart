/**
 * SCRAP RATES — owner-maintained (or synced daily via `scripts/sync-rates.mjs`).
 *
 * The /scrap-rates and /scrap-rates/[slug] pages (and their sitemap entries
 * and links) only exist when `items` is non-empty AND `updatedAt` is within
 * MAX_AGE_DAYS of the build. Stale rates take the pages down automatically on
 * the next deploy rather than showing outdated prices.
 *
 * TODO(owner): fill in real indicative rates you are willing to quote — either
 * an explicit `min`–`max` range OR a single daily `topRate` (which automatically
 * calculates a clean `min`–`max` range, e.g. topRate 700 → ₹500–₹700 / kg).
 * Never copy another dealer's rates.
 */
export type RateItem = {
  /** Links the row to /materials/{slug}. */
  materialSlug: string;
  grade: string;
  /** Optional explicit minimum/maximum rupees per unit. */
  min?: number;
  max?: number;
  /** Single top market rate; used to auto-calculate `min`–`max` when `min`/`max` are omitted. */
  topRate?: number;
  /** Minimum fraction of `topRate` used for auto-range (defaults to 0.72, i.e. 700 → 500–700). */
  minRatio?: number;
  unit: "kg" | "tonne" | "piece";
};

export const MAX_AGE_DAYS = 14;

export const scrapRates: { updatedAt: string | null; items: RateItem[] } = {
  updatedAt: "2026-12-04",
  items: [
  { materialSlug: "copper-scrap", grade: "Bare wire, pipe, armature & clean copper", min: 750, max: 1040, unit: "kg" },
  { materialSlug: "cable-wire-scrap", grade: "Insulated house wire, armoured & data cable", min: 240, max: 340, unit: "kg" },
  { materialSlug: "brass-scrap", grade: "Yellow brass, taps, valves & fittings", min: 480, max: 640, unit: "kg" },
  { materialSlug: "aluminium-scrap", grade: "Extruded sections, window frames, utensils & cast", min: 180, max: 245, unit: "kg" },
  { materialSlug: "iron-scrap", grade: "Heavy melting iron, cast iron, grills & gates", min: 18, max: 25, unit: "kg" },
  { materialSlug: "steel-scrap", grade: "MS angles, sheets, TMT offcuts & pipes", min: 19, max: 25, unit: "kg" },
  { materialSlug: "stainless-steel-scrap", grade: "SS 202 / 304 utensils, sheets & kitchen steel", min: 35, max: 55, unit: "kg" },
  { materialSlug: "paper-scrap", grade: "Newspaper, books & office paper raddi", min: 11, max: 14, unit: "kg" },
  { materialSlug: "cardboard-scrap", grade: "Flattened corrugated cartons & kraft boxes", min: 10, max: 13, unit: "kg" },
  { materialSlug: "plastic-scrap", grade: "HDPE, PP, crates & rigid plastic", min: 10, max: 14, unit: "kg" },
  { materialSlug: "battery-scrap", grade: "Car, inverter & UPS lead-acid batteries", min: 70, max: 90, unit: "kg" },
  { materialSlug: "computer-laptop-scrap", grade: "Desktop CPU, laptop & IT hardware (as e-waste rules)", min: 230, max: 330, unit: "piece" },
  { materialSlug: "ac-appliance-scrap", grade: "Split / window AC, fridge & washing machine", min: 1350, max: 4050, unit: "piece" },
  { materialSlug: "drums-barrels", grade: "Empty MS & HDPE plastic drums (200 L)", min: 225, max: 630, unit: "piece" },
  ],
};
