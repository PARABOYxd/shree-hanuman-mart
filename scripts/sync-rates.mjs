#!/usr/bin/env node
/**
 * Syncs indicative scrap rates into `src/data/rates.ts` from a published
 * Google Sheet CSV (`RATES_SHEET_CSV_URL`) or a local CSV (`--file <path>`).
 *
 * Expected CSV header:
 *   material_slug,grade,top_rate,min_ratio,unit,min_rate,max_rate
 *
 * Rows without a positive `top_rate` (or `max_rate`) are skipped so the owner
 * can keep a full template sheet and only fill active prices.
 */
import fs from "node:fs";
import path from "node:path";

const DEFAULT_MIN_RATIO = 0.72;
const VALID_UNITS = new Set(["kg", "tonne", "piece"]);

function computeRateRange(topRate, minRatio = DEFAULT_MIN_RATIO) {
  const safeTop = Math.max(0, Math.round(topRate));
  const clampedRatio = Math.min(1, Math.max(0.1, minRatio));
  const step = safeTop >= 200 ? 10 : safeTop >= 50 ? 5 : 1;
  const min = Math.min(safeTop, Math.max(0, Math.round((safeTop * clampedRatio) / step) * step));
  return { min, max: safeTop };
}

function parseCsvLine(line) {
  const cols = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      cols.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  cols.push(cur.trim());
  return cols;
}

function parseCsv(text) {
  const lines = text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"));
  if (lines.length < 2) return [];
  const header = parseCsvLine(lines[0]).map((h) => h.toLowerCase());
  const idx = (name) => header.indexOf(name);
  const items = [];

  for (const line of lines.slice(1)) {
    const cols = parseCsvLine(line);
    const get = (name) => {
      const i = idx(name);
      return i >= 0 ? (cols[i] ?? "").trim() : "";
    };

    const materialSlug = get("material_slug");
    const grade = get("grade");
    const unit = get("unit") || "kg";
    if (!materialSlug || !grade || !VALID_UNITS.has(unit)) continue;

    const topRate = Number(get("top_rate"));
    const minRatioRaw = Number(get("min_ratio"));
    const minRatio = Number.isFinite(minRatioRaw) && minRatioRaw > 0 ? minRatioRaw : DEFAULT_MIN_RATIO;
    const minOverride = Number(get("min_rate"));
    const maxOverride = Number(get("max_rate"));

    let min = 0;
    let max = 0;
    if (Number.isFinite(minOverride) && Number.isFinite(maxOverride) && maxOverride > 0) {
      min = Math.min(Math.round(minOverride), Math.round(maxOverride));
      max = Math.max(Math.round(minOverride), Math.round(maxOverride));
    } else if (Number.isFinite(topRate) && topRate > 0) {
      ({ min, max } = computeRateRange(topRate, minRatio));
    } else {
      continue;
    }

    items.push({ materialSlug, grade, min, max, unit });
  }
  return items;
}

function todayIst() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

async function loadCsvText() {
  const fileFlag = process.argv.indexOf("--file");
  if (fileFlag >= 0 && process.argv[fileFlag + 1]) {
    const p = path.resolve(process.cwd(), process.argv[fileFlag + 1]);
    return fs.readFileSync(p, "utf8");
  }
  const url = process.env.RATES_SHEET_CSV_URL?.trim();
  if (!url) {
    console.error("Set RATES_SHEET_CSV_URL or pass --file <path-to-csv>.");
    process.exit(1);
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch CSV (${res.status} ${res.statusText})`);
  return res.text();
}

async function main() {
  const csv = await loadCsvText();
  const items = parseCsv(csv);
  if (items.length === 0) {
    console.error("No active rate rows found (add positive top_rate or min_rate/max_rate values). Aborting without modifying src/data/rates.ts.");
    process.exit(1);
  }

  const updatedAt = todayIst();
  const renderedItems = items
    .map(
      (i) =>
        `  { materialSlug: ${JSON.stringify(i.materialSlug)}, grade: ${JSON.stringify(i.grade)}, min: ${i.min}, max: ${i.max}, unit: ${JSON.stringify(i.unit)} },`,
    )
    .join("\n");

  const output = `/**
 * SCRAP RATES — owner-maintained (or synced daily via \`scripts/sync-rates.mjs\`).
 *
 * The /scrap-rates and /scrap-rates/[slug] pages (and their sitemap entries
 * and links) only exist when \`items\` is non-empty AND \`updatedAt\` is within
 * MAX_AGE_DAYS of the build. Stale rates take the pages down automatically on
 * the next deploy rather than showing outdated prices.
 *
 * TODO(owner): fill in real indicative rates you are willing to quote — either
 * an explicit \`min\`–\`max\` range OR a single daily \`topRate\` (which automatically
 * calculates a clean \`min\`–\`max\` range, e.g. topRate 700 → ₹500–₹700 / kg).
 * Never copy another dealer's rates.
 */
export type RateItem = {
  /** Links the row to /materials/{slug}. */
  materialSlug: string;
  grade: string;
  /** Optional explicit minimum/maximum rupees per unit. */
  min?: number;
  max?: number;
  /** Single top market rate; used to auto-calculate \`min\`–\`max\` when \`min\`/\`max\` are omitted. */
  topRate?: number;
  /** Minimum fraction of \`topRate\` used for auto-range (defaults to 0.72, i.e. 700 → 500–700). */
  minRatio?: number;
  unit: "kg" | "tonne" | "piece";
};

export const MAX_AGE_DAYS = 14;

export const scrapRates: { updatedAt: string | null; items: RateItem[] } = {
  updatedAt: ${JSON.stringify(updatedAt)},
  items: [
${renderedItems}
  ],
};
`;

  const outPath = path.resolve(process.cwd(), "src/data/rates.ts");
  fs.writeFileSync(outPath, output, "utf8");
  console.log(`Updated ${outPath} with ${items.length} rate rows (updatedAt: ${updatedAt}).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
