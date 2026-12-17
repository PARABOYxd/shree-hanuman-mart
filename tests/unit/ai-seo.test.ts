import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import { buildLlmsTxt, businessSummary } from "@/lib/seo/llms";
import { cityAnswer, localityAnswer, materialAnswer, serviceAnswer } from "@/lib/seo/answers";
import { faqSchema, organizationSchema } from "@/lib/seo/schema";
import { generalFaqs, homepageFaqs } from "@/data/faqs";
import { getPublishedMaterials, getPublishedServices, serviceHref } from "@/lib/catalog";
import { getCity, getPublishedCities, getPublishedLocalities } from "@/lib/pseo";
import { siteConfig } from "@/config/site";

/** The owner-confirmed minimum load outside the core area is the one allowed amount. */
const minLoad = `loads worth ${siteConfig.minLoadOutsideCore} or more`;

const words = (s: string) => s.trim().split(/\s+/).length;

describe("AI crawler access", () => {
  it("explicitly allows the main AI and search bots", () => {
    const rules = [robots().rules].flat();
    const agents = rules.flatMap((r) => [r.userAgent].flat());
    for (const bot of ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Google-Extended", "Bingbot"]) {
      expect(agents, bot).toContain(bot);
    }
    for (const r of rules) expect([r.disallow].flat()).not.toContain("/");
  });
});

describe("llms.txt", () => {
  const txt = buildLlmsTxt();

  it("states the core business facts", () => {
    expect(txt.startsWith(`# ${siteConfig.name}`)).toBe(true);
    expect(txt).toContain("Shree Hanuman Metal & Paper Mart");
    expect(txt).toContain("Established: 1998");
    expect(txt).toContain("Mogal Lane");
    expect(txt).toContain(siteConfig.contact.phoneDisplay);
  });

  it("links every service, material and area page", () => {
    for (const s of getPublishedServices()) expect(txt).toContain(`${serviceHref(s)})`);
    for (const m of getPublishedMaterials()) expect(txt).toContain(`/materials/${m.slug})`);
    for (const l of getPublishedLocalities()) expect(txt).toContain(`/service-areas/${l.citySlug}/${l.slug})`);
  });

  it("never states prices", () => {
    // "per kg" may appear in a title ("Cardboard Scrap Price per Kg") but never after a number.
    expect(txt.replaceAll(minLoad, "")).not.toMatch(/₹|\bRs\.?\s?\d|\d\s*(?:\/|per\s+)kg/i);
  });
});

describe("answer-first copy", () => {
  const mumbai = getCity("mumbai")!;

  it("keeps every quick answer self-contained and quotable (35–90 words)", () => {
    const answers = [
      businessSummary(),
      ...getPublishedCities().map((c) => cityAnswer(c).answer),
      ...getPublishedLocalities().map((l) => localityAnswer(getCity(l.citySlug)!, l).answer),
      ...getPublishedServices().map((s) => serviceAnswer(s, mumbai).answer),
      ...getPublishedMaterials().map((m) => materialAnswer(m, mumbai).answer),
    ];
    for (const a of answers) {
      expect(words(a), a).toBeGreaterThanOrEqual(35);
      expect(words(a), a).toBeLessThanOrEqual(90);
      expect(a).toContain(siteConfig.name);
      expect(a).not.toMatch(/₹|\bRs\.?\s?\d/);
    }
  });

  it("names the place in each area answer and recognises the home area", () => {
    const bandra = getPublishedLocalities().find((l) => l.slug === "bandra")!;
    const mahim = getPublishedLocalities().find((l) => l.slug === "mahim")!;
    expect(localityAnswer(mumbai, bandra).answer).toContain("Bandra, Mumbai");
    expect(localityAnswer(mumbai, mahim).answer).toContain("Our shop is right here in Mahim");
  });

  it("answers the top searched Mumbai questions on the homepage", () => {
    const qs = homepageFaqs.map((f) => f.question);
    expect(qs).toContain("What is the scrap rate today in Mumbai?");
    expect(qs).toContain("Can I sell scrap online in Mumbai?");
    for (const f of generalFaqs.flatMap((g) => g.items)) expect(f.answer.replaceAll(minLoad, "")).not.toMatch(/₹|\bRs\.?\s?\d|per kg/i);
  });
});

describe("structured data for AI", () => {
  it("builds FAQPage schema", () => {
    const s = faqSchema(homepageFaqs);
    expect(s["@type"]).toBe("FAQPage");
    expect((s.mainEntity as unknown[]).length).toBe(homepageFaqs.length);
  });

  it("lists services and served areas on the business entity", () => {
    const org = organizationSchema();
    expect((org.hasOfferCatalog as { itemListElement: unknown[] }).itemListElement.length).toBe(getPublishedServices().length);
    const areas = org.areaServed as { name: string }[];
    expect(areas.map((a) => a.name)).toEqual(expect.arrayContaining(["Mumbai", "Bandra, Mumbai", "Mahim, Mumbai"]));
  });
});
