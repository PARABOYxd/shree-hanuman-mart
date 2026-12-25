import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { partners } from "@/data/partners";
import { MIN_PARTNERS, getPublishedPartners, isNetworkPublished, partnersByType } from "@/lib/partners";
import { organizationSchema } from "@/lib/seo/schema";
import type { Partner } from "@/types/partner";

const make = (n: number, type: Partner["type"] = "client"): Partner[] =>
  Array.from({ length: n }, (_, i) => ({ name: `Partner ${i}`, type, description: "Test partner." }));

describe("our-network publishing gate", () => {
  it("stays unpublished below the minimum", () => {
    expect(isNetworkPublished(make(MIN_PARTNERS - 1))).toBe(false);
    expect(getPublishedPartners(make(MIN_PARTNERS - 1))).toEqual([]);
    expect(partnersByType(make(MIN_PARTNERS - 1))).toEqual([]);
  });

  it("publishes at the minimum and groups by type in a fixed order", () => {
    const data = [...make(2, "supplier"), ...make(1, "client")];
    expect(isNetworkPublished(data)).toBe(true);
    expect(partnersByType(data).map(([t]) => t)).toEqual(["client", "supplier"]);
  });
});

describe("partner data", () => {
  it("is complete, unique and free of claims or link-exchange wording", () => {
    const names = new Set<string>();
    for (const p of partners) {
      expect(p.name.trim()).not.toBe("");
      expect(names.has(p.name), `duplicate partner ${p.name}`).toBe(false);
      names.add(p.name);
      expect(["client", "supplier", "transporter", "association"]).toContain(p.type);
      expect(p.description.length, p.name).toBeGreaterThan(10);
      expect(p.description.length, p.name).toBeLessThanOrEqual(200);
      if (p.website) expect(p.website).toMatch(/^https:\/\//);
      expect(`${p.name} ${p.description}`).not.toMatch(/backlink|link exchange|link to us|₹|GSTIN/i);
    }
  });

  it("the page copy never asks for links", () => {
    const page = readFileSync("src/app/our-network/page.tsx", "utf8");
    expect(page).not.toMatch(/backlink|link exchange|link to us/i);
  });
});

describe("no unverified memberships", () => {
  it("organization schema has no memberOf", () => {
    expect(organizationSchema()).not.toHaveProperty("memberOf");
  });
});
