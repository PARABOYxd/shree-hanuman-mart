import { describe, expect, it } from "vitest";
import { langPages } from "@/data/lang-pages";
import { getMaterial, getService } from "@/lib/catalog";
import { langPath, languagesForEnPath, languagesForKey } from "@/lib/lang";
import {
  computeRateRange,
  getPublishedRateMaterialSlugs,
  getPublishedRates,
  getPublishedRatesForMaterial,
  isLiveHref,
} from "@/lib/rates";
import sitemap from "@/app/sitemap";
import { getSiteUrl } from "@/config/site";

describe("Hindi and Marathi pages", () => {
  it("have unique paths, titles and descriptions", () => {
    const paths = langPages.map(langPath);
    expect(new Set(paths).size).toBe(paths.length);
    expect(new Set(langPages.map((p) => p.title)).size).toBe(langPages.length);
    expect(new Set(langPages.map((p) => p.description)).size).toBe(langPages.length);
  });

  it("are actually written in Devanagari", () => {
    for (const p of langPages) expect(p.h1, p.slug).toMatch(/[ऀ-ॿ]/);
  });

  it("point to English pages that exist", () => {
    for (const p of langPages) {
      if (!p.enPath || p.enPath === "/") continue;
      const [, kind, slug] = p.enPath.split("/");
      expect(kind === "materials" ? getMaterial(slug) : getService(slug), p.enPath).toBeDefined();
    }
  });

  it("produce reciprocal hreflang groups", () => {
    for (const p of langPages) {
      const group = languagesForKey(p.key);
      expect(Object.values(group)).toContain(langPath(p));
      // every member of the group must emit the same map
      for (const [, href] of Object.entries(group)) {
        const member = langPages.find((q) => langPath(q) === href);
        if (member) expect(languagesForKey(member.key)).toEqual(group);
        else expect(languagesForEnPath(href)).toEqual(group);
      }
    }
    expect(languagesForEnPath("/")).toMatchObject({ "en-IN": "/", "hi-IN": "/hi", "mr-IN": "/mr", "x-default": "/" });
  });

  it("are listed in the sitemap", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain(`${getSiteUrl()}/hi/kabadiwala-near-me`);
    expect(urls).toContain(`${getSiteUrl()}/mr/bhangarwala-near-me`);
  });
});

describe("scrap rates gate", () => {
  const now = new Date("2026-12-10T00:00:00Z");
  const item = { materialSlug: "copper-scrap", grade: "Wire", min: 1, max: 2, unit: "kg" as const };

  it("publishes active rates and includes rate pages in sitemap", () => {
    const published = getPublishedRates();
    expect(published).not.toBeNull();
    expect(published?.items.length).toBeGreaterThan(0);
    const urls = sitemap().map((e) => e.url);
    expect(urls.some((u) => u.endsWith("/scrap-rates"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/scrap-rates/copper-scrap"))).toBe(true);
  });

  it("publishes recent rates", () => {
    expect(getPublishedRates({ updatedAt: "2026-12-05", items: [item] }, now)).not.toBeNull();
  });

  it("hides stale or empty rates", () => {
    expect(getPublishedRates({ updatedAt: "2026-11-01", items: [item] }, now)).toBeNull();
    expect(getPublishedRates({ updatedAt: "2026-12-05", items: [] }, now)).toBeNull();
    expect(getPublishedRates({ updatedAt: null, items: [item] }, now)).toBeNull();
  });

  it("computes an intuitive min-max range from a single daily top rate", () => {
    expect(computeRateRange(700)).toEqual({ min: 500, max: 700 });
    expect(computeRateRange(35)).toEqual({ min: 25, max: 35 });
    const data = {
      updatedAt: "2026-12-05",
      items: [{ materialSlug: "copper-scrap", grade: "Bare wire", topRate: 700, unit: "kg" as const }],
    };
    const published = getPublishedRates(data, now);
    expect(published?.items[0]).toMatchObject({ min: 500, max: 700, unit: "kg" });
    expect(getPublishedRateMaterialSlugs(data, now)).toEqual(["copper-scrap"]);
    expect(getPublishedRatesForMaterial("copper-scrap", data, now)?.items).toHaveLength(1);
    expect(getPublishedRatesForMaterial("iron-scrap", data, now)).toBeNull();
  });
});

describe("links to rate pages", () => {
  const now = new Date("2026-12-10T00:00:00Z");
  const item = { materialSlug: "iron-scrap", grade: "Heavy", min: 1, max: 2, unit: "kg" as const };

  it("are kept while rates are published, for materials that have rates", () => {
    const data = { updatedAt: "2026-12-05", items: [item] };
    expect(isLiveHref("/scrap-rates", data, now)).toBe(true);
    expect(isLiveHref("/scrap-rates/iron-scrap", data, now)).toBe(true);
    expect(isLiveHref("/scrap-rates/copper-scrap", data, now)).toBe(false);
  });

  it("are dropped when rates are stale; other links are unaffected", () => {
    const stale = { updatedAt: "2026-11-01", items: [item] };
    expect(isLiveHref("/scrap-rates", stale, now)).toBe(false);
    expect(isLiveHref("/scrap-rates/iron-scrap", stale, now)).toBe(false);
    expect(isLiveHref("/contact", stale, now)).toBe(true);
  });
});
