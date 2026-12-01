/**
 * SCRAP RATES — owner-maintained (or synced daily via `scripts/sync-rates.mjs`).
 *
 * The /scrap-rates and /scrap-rates/[slug] pages (and their sitemap entries
 * and links) only exist when `items` is non-empty AND `updatedAt` is within
 * MAX_AGE_DAYS of the build. Stale rates take the pages down automatically on
 * the next deploy rather than showing outdated prices.
 *
 * Update `topRate` (or explicit `min`/`max`) whenever market rates shift.
 * `topRate` automatically calculates an indicative `min`–`max` range (e.g.
 * topRate 1040 → ₹750–₹1,040 / kg) to reflect grade, cleanliness and lot size.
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
  updatedAt: "2026-12-01",
  items: [
    { materialSlug: "copper-scrap", grade: "Bare wire, pipe, armature & clean copper", topRate: 1040, minRatio: 0.72, unit: "kg" },
    { materialSlug: "cable-wire-scrap", grade: "Insulated house wire, armoured & data cable", topRate: 340, minRatio: 0.70, unit: "kg" },
    { materialSlug: "brass-scrap", grade: "Yellow brass, taps, valves & fittings", topRate: 640, minRatio: 0.75, unit: "kg" },
    { materialSlug: "aluminium-scrap", grade: "Extruded sections, window frames, utensils & cast", topRate: 245, minRatio: 0.75, unit: "kg" },
    { materialSlug: "iron-scrap", grade: "Heavy melting iron, cast iron, grills & gates", topRate: 25, minRatio: 0.72, unit: "kg" },
    { materialSlug: "steel-scrap", grade: "MS angles, sheets, TMT offcuts & pipes", topRate: 25, minRatio: 0.75, unit: "kg" },
    { materialSlug: "stainless-steel-scrap", grade: "SS 202 / 304 utensils, sheets & kitchen steel", topRate: 55, minRatio: 0.65, unit: "kg" },
    { materialSlug: "paper-scrap", grade: "Newspaper, books & office paper raddi", topRate: 14, minRatio: 0.75, unit: "kg" },
    { materialSlug: "cardboard-scrap", grade: "Flattened corrugated cartons & kraft boxes", topRate: 13, minRatio: 0.75, unit: "kg" },
    { materialSlug: "plastic-scrap", grade: "HDPE, PP, crates & rigid plastic", topRate: 14, minRatio: 0.70, unit: "kg" },
    { materialSlug: "battery-scrap", grade: "Car, inverter & UPS lead-acid batteries", topRate: 90, minRatio: 0.75, unit: "kg" },
    { materialSlug: "computer-laptop-scrap", grade: "Desktop CPU, laptop & IT hardware (as e-waste rules)", topRate: 330, minRatio: 0.70, unit: "piece" },
    { materialSlug: "ac-appliance-scrap", grade: "Split / window AC, fridge & washing machine", min: 1350, max: 4050, unit: "piece" },
    { materialSlug: "drums-barrels", grade: "Empty MS & HDPE plastic drums (200 L)", min: 225, max: 630, unit: "piece" },
  ],
};
