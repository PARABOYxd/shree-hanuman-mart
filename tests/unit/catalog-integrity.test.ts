import { describe, expect, it } from "vitest";
import { services } from "@/data/services";
import { materials } from "@/data/materials";
import { posts } from "@/data/blog";
import { getMaterial, getService } from "@/lib/catalog";
import { siteConfig } from "@/config/site";

const all = [...services, ...materials];

describe("catalogue integrity", () => {
  it("contains all required service and material pages", () => {
    expect(services.map((s) => s.slug).sort()).toEqual(
      [
        "bulk-scrap-buying",
        "industrial-scrap-buying",
        "factory-scrap-clearance",
        "warehouse-clearance",
        "godown-clearance",
        "office-scrap-clearance",
        "shop-clearance",
        "room-clearance",
        "property-clearance",
        "redevelopment-clearance",
        "hotel-dismantling",
        "office-dismantling",
        "home-dismantling",
        "villa-bungalow-dismantling",
        "old-window-removal",
        "old-machinery-buying",
        "construction-scrap-clearance",
        "commercial-scrap-collection",
        "society-scrap-drive",
        "annual-scrap-contract",
        "home-scrap-pickup",
      ].sort(),
    );
    expect(materials).toHaveLength(23);
  });

  it("has unique slugs across services and materials", () => {
    const slugs = all.map((i) => i.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("has unique, reasonably sized titles and descriptions", () => {
    const titles = [...all.map((i) => i.metaTitle), ...posts.map((p) => p.title)];
    const descriptions = [...all.map((i) => i.metaDescription), ...posts.map((p) => p.description)];
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    for (const t of all.map((i) => i.metaTitle)) expect(t.length, t).toBeLessThanOrEqual(70);
    for (const d of descriptions) {
      expect(d.length, d).toBeGreaterThanOrEqual(70);
      expect(d.length, d).toBeLessThanOrEqual(170);
    }
  });

  it("only links to services and materials that exist", () => {
    for (const s of services) {
      for (const r of s.relatedServices) expect(getService(r), `${s.slug} → ${r}`).toBeDefined();
      for (const r of s.relatedMaterials) expect(getMaterial(r), `${s.slug} → ${r}`).toBeDefined();
    }
    for (const m of materials) for (const r of m.relatedServices) expect(getService(r), `${m.slug} → ${r}`).toBeDefined();
    for (const p of posts) {
      for (const r of p.relatedServices) expect(getService(r)).toBeDefined();
      for (const r of p.relatedMaterials) expect(getMaterial(r)).toBeDefined();
    }
  });

  it("never publishes prices or rupee amounts", () => {
    // The owner-confirmed minimum load outside the core area is the one allowed amount.
    const text = JSON.stringify([services, materials, posts]).replaceAll(`loads worth ${siteConfig.minLoadOutsideCore} or more`, "");
    // "per kg" is allowed as a search phrase ("cardboard price per kg") but never after a number.
    expect(text).not.toMatch(/₹|\bRs\.?\s?\d|\bINR\b|\d\s*(?:\/|per\s+)kg/i);
  });

  it("gives every image alt text and unique images across all materials", () => {
    for (const i of all) expect(i.image.alt.length).toBeGreaterThan(10);
    const matImages = materials.map((m) => m.image.src);
    expect(new Set(matImages).size).toBe(materials.length);
  });

  it("uses only owner-provided business facts", () => {
    // From the shop board and Justdial listing supplied by the owner.
    expect(siteConfig.address?.postalCode).toBe("400016");
    expect(siteConfig.address?.streetAddress).toContain("Mogal Lane");
    expect(siteConfig.foundedYear).toBe(1998);
    expect(siteConfig.contact.whatsapp).toBe("919821816308");
    expect(siteConfig.contact.email).toBe("shreehanumanmart@gmail.com");
    // Still unknown — must not be invented.
    expect(siteConfig.businessHours).toEqual([
      expect.objectContaining({ label: "Mon–Sat", opens: "09:00", closes: "20:00" }),
      expect.objectContaining({ label: "Sunday", days: ["Sunday"], opens: "09:00", closes: "18:00" }),
    ]);
    expect(siteConfig.gstin).toBeNull();
    expect(siteConfig.compliance.eWasteRegistration).toBeNull();
    const ewaste = getMaterial("e-waste");
    expect(ewaste?.regulatoryNote).toMatch(/E-Waste \(Management\) Rules, 2022/);
    expect(ewaste?.regulatoryNote).not.toMatch(/authori[sz]ed|registered with/i);
  });

  it("gives every dismantling service the full page sections", () => {
    for (const s of services.filter((x) => x.published && x.group === "dismantling")) {
      expect(s.scope?.length, s.slug).toBeGreaterThanOrEqual(4);
      expect(s.prepare?.length, s.slug).toBeGreaterThanOrEqual(3);
      expect(s.excluded?.length, s.slug).toBeGreaterThanOrEqual(2);
      expect(s.highlights?.length, s.slug).toBeLessThanOrEqual(3);
      // Owner rule: no civil work is promised anywhere.
      expect(s.excluded!.join(" ").toLowerCase(), s.slug).toMatch(/civil|demolition/);
    }
  });
});
