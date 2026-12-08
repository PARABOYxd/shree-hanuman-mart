import type { MetadataRoute } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";
import { getPublishedMaterials, getPublishedServices } from "@/lib/catalog";
import { getPublishedPosts } from "@/lib/blog";
import { langPages } from "@/data/lang-pages";
import { langPath } from "@/lib/lang";
import { getPublishedRateMaterialSlugs, getPublishedRates } from "@/lib/rates";
import {
  getPublishedCities,
  getLocality,
  getPublishedLocalities,
  getPublishedLocalityTopics,
  getPublishedLocationMaterials,
  getPublishedLocationServices,
  materialsInCity,
  pseoPaths,
} from "@/lib/pseo";

/**
 * Update when site content changes materially. A fixed date is more honest to
 * crawlers than the build time, which would mark every page as changed.
 */
const CONTENT_UPDATED = siteConfig.contentUpdated;

type Entry = MetadataRoute.Sitemap[number];
const entry = (path: string, priority: number, lastModified = CONTENT_UPDATED): Entry => ({
  url: absoluteUrl(path),
  lastModified,
  priority,
});

export default function sitemap(): MetadataRoute.Sitemap {
  const cities = getPublishedCities();

  const core: Entry[] = [
    entry("/", 1),
    entry("/bulk-scrap", 0.9),
    entry("/property-clearance", 0.9),
    entry("/dismantling", 0.9),
    entry("/services", 0.8),
    entry("/materials", 0.8),
    entry("/about", 0.5),
    entry("/contact", 0.6),
    entry("/faq", 0.5),
    entry("/blog", 0.5),
    entry("/privacy-policy", 0.2, undefined),
    entry("/terms-and-conditions", 0.2, undefined),
    ...(cities.length ? [entry("/service-areas", 0.6)] : []),
    ...(getPublishedRates()
      ? [
          entry("/scrap-rates", 0.8, getPublishedRates()!.updatedAt),
          ...getPublishedRateMaterialSlugs().map((slug) => entry(`/scrap-rates/${slug}`, 0.7, getPublishedRates()!.updatedAt)),
        ]
      : []),
  ];

  return [
    ...core,
    ...getPublishedServices().map((s) => entry(`/services/${s.slug}`, 0.8)),
    ...getPublishedMaterials().map((m) => entry(`/materials/${m.slug}`, 0.7)),
    ...langPages.map((p) => entry(langPath(p), p.slug ? 0.7 : 0.8)),
    ...getPublishedPosts().map((p) => entry(`/blog/${p.slug}`, 0.5, p.updatedAt ?? p.publishedAt)),
    ...cities.map((c) => entry(pseoPaths.city(c.slug), 0.9)),
    // Core areas (featured) are the top local priority.
    ...getPublishedLocalities().map((l) => entry(pseoPaths.locality(l.citySlug, l.slug), l.featured ? 0.9 : 0.6)),
    ...getPublishedLocalityTopics().map((t) =>
      entry(pseoPaths.localityTopic(t.citySlug, t.localitySlug, t.topicSlug), getLocality(t.citySlug, t.localitySlug)?.featured ? 0.8 : 0.6),
    ),
    ...cities.filter((c) => materialsInCity(c.slug).length > 0).map((c) => entry(pseoPaths.scrapBuyersCity(c.slug), 0.6)),
    ...getPublishedLocationServices().map((e) => entry(pseoPaths.cityService(e.citySlug, e.serviceSlug), 0.6)),
    ...getPublishedLocationMaterials().map((e) => entry(pseoPaths.cityMaterial(e.citySlug, e.materialSlug), 0.6)),
  ];
}
