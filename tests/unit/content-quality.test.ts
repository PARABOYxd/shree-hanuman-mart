import { describe, expect, it } from "vitest";
import { posts } from "@/data/blog";
import { langPages } from "@/data/lang-pages";
import { localities, locationServices } from "@/data/locations";
import { materials } from "@/data/materials";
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
