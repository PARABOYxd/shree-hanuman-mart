import { describe, expect, it } from "vitest";
import { posts } from "@/data/blog";
import { materials } from "@/data/materials";
import { cities } from "@/data/locations";
import { siteConfig } from "@/config/site";
import { ratesPageFaqs, ratesPageSections } from "@/data/rates-page";
import { fillRateTemplate, pickRateTitle, rateRangeLabel } from "@/lib/rates";
import { buildMetadata } from "@/lib/seo/metadata";

const fmt = (iso: string) => iso;
const now = new Date("2026-12-27T00:00:00Z");
const fresh = {
  updatedAt: "2026-12-25",
  items: [{ materialSlug: "cardboard-scrap", grade: "Cartons", min: 10, max: 13, unit: "kg" as const }],
};
const stale = { ...fresh, updatedAt: "2026-11-01" };
// Worst case for title length: large, five-digit amounts.
const wide = (slug: string) => ({
  updatedAt: "2026-12-25",
  items: [{ materialSlug: slug, grade: "x", min: 10000, max: 99999, unit: "kg" as const }],
});

describe("live rate templates", () => {
  it("fills range and date from fresh data", () => {
    expect(rateRangeLabel("cardboard-scrap", fresh, now)).toBe("₹10–₹13");
    expect(fillRateTemplate("Price {range} ({date})", "cardboard-scrap", fmt, fresh, now)).toBe("Price ₹10–₹13 (2026-12-25)");
  });

  it("returns nothing when rates are stale or missing, so no old price is shown", () => {
    expect(rateRangeLabel("cardboard-scrap", stale, now)).toBeNull();
    expect(fillRateTemplate("{range}", "cardboard-scrap", fmt, stale, now)).toBeNull();
    expect(pickRateTitle(["{range}"], "copper-scrap", fmt, 60, fresh, now)).toBeNull();
  });

  it("picks the first title that fits", () => {
    expect(pickRateTitle(["x".repeat(61) + "{range}", "Short {range}"], "cardboard-scrap", fmt, 60, fresh, now)).toBe("Short ₹10–₹13");
  });

  const configs = [
    ...posts.flatMap((p) => (p.liveRate ? [{ name: p.slug, slug: p.liveRate.materialSlug, titles: p.liveRate.titles }] : [])),
    ...materials.flatMap((m) => (m.liveRate ? [{ name: m.slug, slug: m.slug, titles: m.liveRate.titles }] : [])),
  ];

  it.each(configs)("$name always has a title within 60 characters", ({ slug, titles }) => {
    expect(pickRateTitle(titles, slug, fmt, 60, wide(slug), now)).not.toBeNull();
  });

  it("rate content files hold no amounts", () => {
    const text = JSON.stringify([posts.map((p) => p.liveRate), materials.map((m) => m.liveRate)]);
    expect(text).not.toMatch(/₹|\bRs\.?\s?\d|\d\s*(?:\/|per\s+)kg/i);
  });
});

describe("/scrap-rates explainer", () => {
  it("has five FAQs and about 600 words, with no invented amounts", () => {
    expect(ratesPageFaqs).toHaveLength(5);
    const words = [
      ...ratesPageSections.flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.list ?? [])]),
      ...ratesPageFaqs.flatMap((f) => [f.question, f.answer]),
    ]
      .join(" ")
      .split(/\s+/).length;
    expect(words).toBeGreaterThanOrEqual(550);
    const text = JSON.stringify([ratesPageSections, ratesPageFaqs]).replaceAll(`loads worth ${siteConfig.minLoadOutsideCore} or more`, "");
    expect(text).not.toMatch(/₹|\bRs\.?\s?\d|\d\s*(?:\/|per\s+)kg/i);
  });
});

describe("city title overrides", () => {
  it.each(cities.filter((c) => c.metaTitle))("$slug renders within 60 characters", (c) => {
    const t = buildMetadata({ title: c.metaTitle!, description: "x", path: "/x" }).title;
    const rendered = typeof t === "string" ? `${t} | ${siteConfig.name}` : (t as { absolute: string }).absolute;
    expect(rendered.length).toBeLessThanOrEqual(60);
  });
});
