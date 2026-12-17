import { describe, expect, it } from "vitest";
import { posts } from "@/data/blog";
import { HI_METAL_RATES_HEADING, langPages } from "@/data/lang-pages";
import { localities, locationServices } from "@/data/locations";
import { materials } from "@/data/materials";
import { getMaterial, getService } from "@/lib/catalog";
import { services } from "@/data/services";
import { langPath } from "@/lib/lang";
import { buildMetadata } from "@/lib/seo/metadata";
import type { BlogPost } from "@/types/blog";
import type { LangPage } from "@/data/lang-pages";

/** The <title> a page actually renders, with the root layout's brand template applied. */
function renderedTitle(title: string): string {
  const t = buildMetadata({ title, description: "x", path: "/x" }).title;
  return typeof t === "string" ? `${t} | Shree Hanuman Mart` : (t as { absolute: string }).absolute;
}

describe("page titles stay within 60 characters", () => {
  const sources: [string, string][] = [
    ...materials.map((m): [string, string] => [`/materials/${m.slug}`, m.metaTitle]),
    ...services.map((s): [string, string] => [`/services/${s.slug}`, s.metaTitle]),
    ...localities.map((l): [string, string] => [`locality ${l.slug}`, l.seoTitle]),
    ...locationServices.map((e): [string, string] => [`location service ${e.citySlug}/${e.serviceSlug}`, e.seoTitle]),
    ...posts.map((p): [string, string] => [`/blog/${p.slug}`, p.metaTitle ?? p.title]),
    ...langPages.map((p): [string, string] => [langPath(p), p.title]),
  ];

  it.each(sources)("%s", (_path, title) => {
    expect(renderedTitle(title).length).toBeLessThanOrEqual(60);
  });
});

const words = (texts: string[]) => texts.join(" ").split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

const langWords = (p: LangPage) =>
  words([
    p.h1,
    ...p.intro,
    ...p.sections.flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.list ?? [])]),
    ...p.faqs.flatMap((f) => [f.question, f.answer]),
  ]);

const postWords = (p: BlogPost) =>
  words([p.title, ...(p.takeaways ?? []), ...p.body.flatMap((b) => ("text" in b ? [b.text] : b.items))]);

describe("previously thin pages keep 350+ words of their own content", () => {
  const langTargets = [
    "/hi/copper-scrap",
    "/hi/society-scrap-drive",
    "/hi/office-scrap",
    "/mr/society-scrap-drive",
    "/mr/ghar-office-rikame-karne",
    "/mr/redevelopment-imarat-rikami-karne",
  ];
  const blogTargets = ["annual-scrap-contract-guide", "scrap-pickup-mumbai-how-it-works"];

  it.each(langTargets)("%s", (path) => {
    const page = langPages.find((p) => langPath(p) === path);
    expect(page, path).toBeDefined();
    // Counted without the optional rates section, so the page stays above 350 when rates are unpublished.
    const withoutRates = { ...page!, sections: page!.sections.filter((s) => s.heading !== "तांबे का आज का अनुमानित भाव") };
    expect(langWords(withoutRates)).toBeGreaterThanOrEqual(350);
  });

  it.each(blogTargets)("/blog/%s", (slug) => {
    const post = posts.find((p) => p.slug === slug);
    expect(post, slug).toBeDefined();
    expect(postWords(post!)).toBeGreaterThanOrEqual(350);
  });
});

const guideSlugs = [
  "sell-empty-glass-bottles-mumbai",
  "sell-old-inverter-ups-battery-mumbai",
  "cardboard-scrap-price-per-kg-mumbai",
  "old-machinery-buyers-mumbai",
  "scrap-material-quotation-mumbai",
  "redevelopment-site-scrap-clearance-mumbai",
];

/** Internal paths a blog or section link may point to. */
function isKnownPath(href: string): boolean {
  if (href.startsWith("#")) return true;
  const [, first, second] = href.split(/[?#]/)[0].split("/");
  if (["", "contact", "bulk-scrap", "scrap-rates", "about", "faq", "blog"].includes(first) && !second) return true;
  if (first === "services") return !!getService(second);
  if (first === "materials") return !!getMaterial(second);
  if (first === "scrap-rates") return !!getMaterial(second);
  if (first === "blog") return posts.some((p) => p.slug === second && p.published);
  if (first === "hi" || first === "mr") return langPages.some((p) => langPath(p) === href);
  return false;
}

describe("selling guides", () => {
  it.each(guideSlugs)("/blog/%s is 700–1000 words with 3 FAQs, a CTA and valid links", (slug) => {
    const post = posts.find((p) => p.slug === slug);
    expect(post, slug).toBeDefined();
    const bodyWords = words(post!.body.flatMap((b) => ("text" in b ? [b.text] : b.items)));
    expect(bodyWords).toBeGreaterThanOrEqual(700);
    expect(bodyWords).toBeLessThanOrEqual(1000);
    expect(post!.description.length).toBeLessThanOrEqual(155);
    const faqStart = post!.body.findIndex((b) => b.type === "h2" && b.text === "Frequently asked questions");
    expect(faqStart).toBeGreaterThan(0);
    expect(post!.body.slice(faqStart).filter((b) => b.type === "h3")).toHaveLength(3);
    expect(post!.body.some((b) => b.type === "cta")).toBe(true);
  });

  it("only links to pages that exist", () => {
    const hrefs = [
      ...posts.flatMap((p) => p.body.flatMap((b) => (b.type === "links" ? b.links.map((l) => l.href) : []))),
      ...materials.flatMap((m) => [...(m.extraSections ?? []), ...(m.ratePage?.sections ?? [])].flatMap((s) => s.links ?? []).map((l) => l.href)),
      ...langPages.flatMap((p) => p.sections.flatMap((s) => s.links ?? []).map((l) => l.href)),
    ];
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) expect(isKnownPath(href), href).toBe(true);
  });

  it("/hi/mumbai-mein-bhangar-kahan-bechein is 700–1000 words without the rates section", () => {
    const page = langPages.find((p) => langPath(p) === "/hi/mumbai-mein-bhangar-kahan-bechein");
    expect(page).toBeDefined();
    expect(page!.faqs).toHaveLength(3);
    expect(page!.description.length).toBeLessThanOrEqual(155);
    const n = langWords({ ...page!, sections: page!.sections.filter((s) => s.heading !== HI_METAL_RATES_HEADING) });
    expect(n).toBeGreaterThanOrEqual(700);
    expect(n).toBeLessThanOrEqual(1000);
  });
});
