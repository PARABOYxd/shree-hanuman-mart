import { describe, expect, it } from "vitest";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, organizationSchema, serializeJsonLd } from "@/lib/seo/schema";
import { getSiteUrl } from "@/config/site";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";

describe("buildMetadata", () => {
  it("sets canonical, Open Graph and robots", () => {
    const m = buildMetadata({ title: "T", description: "D", path: "/x", noindex: true });
    expect(m.alternates?.canonical).toBe("/x");
    expect(m.robots).toEqual({ index: false, follow: true });
    expect(m.openGraph).toMatchObject({ url: "/x", title: "T", description: "D" });
  });
});

describe("structured data", () => {
  it("describes the Mahim shop as a local business, without ratings", () => {
    const org = organizationSchema();
    expect(org["@type"]).toBe("RecyclingCenter");
    expect(org.foundingDate).toBe("1998");
    expect(org.alternateName).toBe("Shree Hanuman Metal & Paper Mart");
    expect(org.address).toMatchObject({ postalCode: "400016", addressLocality: "Mumbai", addressCountry: "IN" });
    expect(org).not.toHaveProperty("aggregateRating");
    expect(org).not.toHaveProperty("review");
    expect(org.openingHoursSpecification).toEqual([
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "20:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday"], opens: "09:00", closes: "18:00" },
    ]);
  });

  it("builds absolute breadcrumb URLs", () => {
    const b = breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]);
    expect(b.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Home", item: `${getSiteUrl()}/` },
      { "@type": "ListItem", position: 2, name: "Services", item: `${getSiteUrl()}/services` },
    ]);
  });

  it("escapes < when serialising", () => {
    expect(serializeJsonLd({ a: "</script><script>" })).not.toContain("</script>");
  });
});

describe("sitemap and robots", () => {
  const urls = sitemap().map((e) => e.url);

  it("lists core, service, material and blog pages but no private or unverified pages", () => {
    expect(urls).toContain(`${getSiteUrl()}/`);
    expect(urls).toContain(`${getSiteUrl()}/services/warehouse-clearance`);
    expect(urls).toContain(`${getSiteUrl()}/materials/copper-scrap`);
    expect(urls.some((u) => u.includes("/blog/"))).toBe(true);
    expect(urls.some((u) => u.includes("/thank-you"))).toBe(false);
    expect(urls).toContain(`${getSiteUrl()}/service-areas/mumbai`);
    expect(urls).toContain(`${getSiteUrl()}/service-areas/mumbai/bandra`);
    expect(urls).toContain(`${getSiteUrl()}/service-areas/mumbai/andheri-east`);
    expect(urls).toContain(`${getSiteUrl()}/service-areas/mumbai/construction-scrap-clearance`);
    expect(urls).not.toContain(`${getSiteUrl()}/service-areas/mumbai/office-scrap-clearance`);
    expect(urls).not.toContain(`${getSiteUrl()}/services/bulk-scrap-buying`);
    expect(urls.some((u) => u.includes("/scrap-buyers/"))).toBe(false);
    expect(urls.some((u) => /\/service-areas\/[^/]+\/[^/]+\/[^/]+$/.test(u))).toBe(false);
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("points robots at the sitemap and blocks the thank-you page", () => {
    const r = robots();
    expect(r.sitemap).toBe(`${getSiteUrl()}/sitemap.xml`);
    expect(JSON.stringify(r.rules)).toContain("/thank-you");
  });
});
