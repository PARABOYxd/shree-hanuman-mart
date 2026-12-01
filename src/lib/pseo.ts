import {
  cities as allCities,
  localities as allLocalities,
  localityTopics as allLocalityTopics,
  locationMaterials as allLocationMaterials,
  locationServices as allLocationServices,
} from "@/data/locations";
import { getMaterial, getService } from "@/lib/catalog";
import { materials } from "@/data/materials";
import { services } from "@/data/services";
import type { City, Locality, LocalityTopic, LocationMaterial, LocationService } from "@/types/location";
import type { Material, Service } from "@/types/catalog";

/**
 * Publishing gates for programmatic SEO pages. A page that fails any gate is
 * not generated, not linked and not listed in the sitemap — so thin, empty or
 * unverified combinations can never reach the index.
 */
export const PSEO_RULES = {
  minCityWords: 120,
  minCityFaqs: 2,
  minComboWords: 80,
  minLocalityWords: 100,
  minLocalityPlaces: 2,
  minTopicWords: 150,
  minTopicFaqs: 2,
  maxDescriptionLength: 165,
} as const;

export function wordCount(paragraphs: string[]): number {
  return paragraphs.join(" ").trim().split(/\s+/).filter(Boolean).length;
}

export type GateResult = { ok: true } | { ok: false; reasons: string[] };

export function checkCity(city: City): GateResult {
  const reasons: string[] = [];
  if (!city.published) reasons.push("not published");
  if (city.serviceCoverageStatus !== "confirmed") reasons.push("coverage not confirmed");
  if (wordCount(city.localContent) < PSEO_RULES.minCityWords) reasons.push(`local content under ${PSEO_RULES.minCityWords} words`);
  if (city.coveredAreas.length === 0) reasons.push("no covered areas listed");
  if (city.localFaqs.length < PSEO_RULES.minCityFaqs) reasons.push(`fewer than ${PSEO_RULES.minCityFaqs} local FAQs`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(city.slug)) reasons.push("invalid slug");
  return reasons.length ? { ok: false, reasons } : { ok: true };
}

type Data = {
  cities: City[];
  localities: Locality[];
  locationServices: LocationService[];
  locationMaterials: LocationMaterial[];
  localityTopics?: LocalityTopic[];
};

const defaultData: Data = {
  cities: allCities,
  localities: allLocalities,
  locationServices: allLocationServices,
  locationMaterials: allLocationMaterials,
  localityTopics: allLocalityTopics,
};

/** Published cities, de-duplicated by slug (first entry wins). */
export function getPublishedCities(data: Data = defaultData): City[] {
  const seen = new Set<string>();
  return data.cities.filter((c) => {
    if (seen.has(c.slug) || !checkCity(c).ok) return false;
    seen.add(c.slug);
    return true;
  });
}

export function getCity(slug: string, data: Data = defaultData): City | undefined {
  return getPublishedCities(data).find((c) => c.slug === slug);
}

export function checkLocationService(entry: LocationService, data: Data = defaultData): GateResult {
  const reasons: string[] = [];
  if (!getCity(entry.citySlug, data)) reasons.push("city not published");
  if (!getService(entry.serviceSlug)) reasons.push("service not published");
  if (!entry.coverageConfirmed) reasons.push("coverage not confirmed");
  if (!entry.published) reasons.push("not published");
  if (wordCount([...entry.uniqueDescription, ...entry.localDetails]) < PSEO_RULES.minComboWords)
    reasons.push(`unique content under ${PSEO_RULES.minComboWords} words`);
  if (!entry.seoTitle.trim() || !entry.seoDescription.trim()) reasons.push("missing SEO title or description");
  return reasons.length ? { ok: false, reasons } : { ok: true };
}

export function checkLocationMaterial(entry: LocationMaterial, data: Data = defaultData): GateResult {
  const reasons: string[] = [];
  if (!getCity(entry.citySlug, data)) reasons.push("city not published");
  if (!getMaterial(entry.materialSlug)) reasons.push("material not published");
  if (!entry.coverageConfirmed) reasons.push("coverage not confirmed");
  if (!entry.published) reasons.push("not published");
  if (wordCount(entry.uniqueContent) < PSEO_RULES.minComboWords) reasons.push(`unique content under ${PSEO_RULES.minComboWords} words`);
  if (!entry.seoTitle.trim() || !entry.seoDescription.trim()) reasons.push("missing SEO title or description");
  return reasons.length ? { ok: false, reasons } : { ok: true };
}

/** Slugs already used under /service-areas/{city}/… by services and materials. */
const reservedSlugs = new Set([...services.map((s) => s.slug), ...materials.map((m) => m.slug)]);

/** Display order of zones on city pages; unlisted zones follow alphabetically. */
const ZONE_ORDER = ["South Mumbai", "Western Line", "Central Line", "Harbour Line"];
const zoneRank = (z: string) => {
  const i = ZONE_ORDER.indexOf(z);
  return i === -1 ? ZONE_ORDER.length : i;
};

export function checkLocality(entry: Locality, data: Data = defaultData): GateResult {
  const reasons: string[] = [];
  if (!getCity(entry.citySlug, data)) reasons.push("city not published");
  if (!entry.coverageConfirmed) reasons.push("coverage not confirmed");
  if (!entry.published) reasons.push("not published");
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(entry.slug)) reasons.push("invalid slug");
  if (reservedSlugs.has(entry.slug)) reasons.push("slug clashes with a service or material");
  if (wordCount(entry.localContent) < PSEO_RULES.minLocalityWords) reasons.push(`local content under ${PSEO_RULES.minLocalityWords} words`);
  if (entry.sides.flatMap((s) => s.places).length < PSEO_RULES.minLocalityPlaces)
    reasons.push(`fewer than ${PSEO_RULES.minLocalityPlaces} named places`);
  if (entry.faqs.length < 1) reasons.push("no FAQs");
  if (!entry.seoTitle.trim() || !entry.seoDescription.trim()) reasons.push("missing SEO title or description");
  return reasons.length ? { ok: false, reasons } : { ok: true };
}

export function getPublishedLocalities(data: Data = defaultData): Locality[] {
  return dedupe(
    data.localities.filter((e) => checkLocality(e, data).ok),
    (e) => `${e.citySlug}/${e.slug}`,
  ).sort((a, b) => zoneRank(a.zone) - zoneRank(b.zone) || a.zone.localeCompare(b.zone) || a.order - b.order);
}

export function getLocality(citySlug: string, slug: string, data: Data = defaultData) {
  return getPublishedLocalities(data).find((e) => e.citySlug === citySlug && e.slug === slug);
}

export function localitiesInCity(citySlug: string, data: Data = defaultData) {
  return getPublishedLocalities(data).filter((e) => e.citySlug === citySlug);
}

/** Core (featured) localities of a city, in route order. */
export function featuredLocalities(citySlug: string, data: Data = defaultData) {
  return localitiesInCity(citySlug, data).filter((e) => e.featured);
}

/** Localities grouped by zone, e.g. { "Western Line": [...] }. */
export function localitiesByZone(citySlug: string, data: Data = defaultData): [string, Locality[]][] {
  const groups = new Map<string, Locality[]>();
  for (const l of localitiesInCity(citySlug, data)) groups.set(l.zone, [...(groups.get(l.zone) ?? []), l]);
  return [...groups.entries()];
}

/** Neighbours along the same zone, for "nearby areas" internal links. */
export function nearbyLocalities(entry: Locality, data: Data = defaultData): Locality[] {
  const same = localitiesInCity(entry.citySlug, data).filter((l) => l.zone === entry.zone);
  const i = same.findIndex((l) => l.slug === entry.slug);
  return [same[i - 1], same[i + 1]].filter((l): l is Locality => Boolean(l));
}

function dedupe<T>(items: T[], key: (t: T) => string): T[] {
  const seen = new Set<string>();
  return items.filter((i) => {
    const k = key(i);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

export function getPublishedLocationServices(data: Data = defaultData): LocationService[] {
  return dedupe(
    data.locationServices.filter((e) => checkLocationService(e, data).ok),
    (e) => `${e.citySlug}/${e.serviceSlug}`,
  );
}

export function getPublishedLocationMaterials(data: Data = defaultData): LocationMaterial[] {
  return dedupe(
    data.locationMaterials.filter((e) => checkLocationMaterial(e, data).ok),
    (e) => `${e.citySlug}/${e.materialSlug}`,
  );
}

export function getLocationService(citySlug: string, serviceSlug: string, data: Data = defaultData) {
  return getPublishedLocationServices(data).find((e) => e.citySlug === citySlug && e.serviceSlug === serviceSlug);
}

export function getLocationMaterial(citySlug: string, materialSlug: string, data: Data = defaultData) {
  return getPublishedLocationMaterials(data).find((e) => e.citySlug === citySlug && e.materialSlug === materialSlug);
}

export function servicesInCity(citySlug: string, data: Data = defaultData) {
  return getPublishedLocationServices(data).filter((e) => e.citySlug === citySlug);
}

export function materialsInCity(citySlug: string, data: Data = defaultData) {
  return getPublishedLocationMaterials(data).filter((e) => e.citySlug === citySlug);
}

/* -------------------------------------------------------------------------- */
/* Locality × topic pages, e.g. /service-areas/mumbai/dadar/shop-clearance     */
/* -------------------------------------------------------------------------- */

export type ResolvedTopic = { kind: "service"; item: Service } | { kind: "material"; item: Material };

/** A topic slug is a published service or a published material. */
export function resolveTopic(slug: string): ResolvedTopic | undefined {
  const service = getService(slug);
  if (service) return { kind: "service", item: service };
  const material = getMaterial(slug);
  return material ? { kind: "material", item: material } : undefined;
}

export function checkLocalityTopic(entry: LocalityTopic, data: Data = defaultData): GateResult {
  const reasons: string[] = [];
  if (!getLocality(entry.citySlug, entry.localitySlug, data)) reasons.push("locality not published");
  if (!resolveTopic(entry.topicSlug)) reasons.push("topic is not a published service or material");
  if (!entry.published) reasons.push("not published");
  if (wordCount([...entry.intro, ...entry.local]) < PSEO_RULES.minTopicWords)
    reasons.push(`unique content under ${PSEO_RULES.minTopicWords} words`);
  if (entry.faqs.length < PSEO_RULES.minTopicFaqs) reasons.push(`fewer than ${PSEO_RULES.minTopicFaqs} FAQs`);
  if (!entry.h1.trim() || !entry.seoTitle.trim() || !entry.seoDescription.trim()) reasons.push("missing H1, SEO title or description");
  if (entry.seoDescription.length > PSEO_RULES.maxDescriptionLength) reasons.push("SEO description too long");
  return reasons.length ? { ok: false, reasons } : { ok: true };
}

export function getPublishedLocalityTopics(data: Data = defaultData): LocalityTopic[] {
  return dedupe(
    (data.localityTopics ?? []).filter((e) => checkLocalityTopic(e, data).ok),
    (e) => `${e.citySlug}/${e.localitySlug}/${e.topicSlug}`,
  );
}

export function getLocalityTopic(citySlug: string, localitySlug: string, topicSlug: string, data: Data = defaultData) {
  return getPublishedLocalityTopics(data).find(
    (e) => e.citySlug === citySlug && e.localitySlug === localitySlug && e.topicSlug === topicSlug,
  );
}

/** Topic pages of one neighbourhood, in data order. */
export function topicsInLocality(citySlug: string, localitySlug: string, data: Data = defaultData) {
  return getPublishedLocalityTopics(data).filter((e) => e.citySlug === citySlug && e.localitySlug === localitySlug);
}

/** The same topic in other neighbourhoods of the city, for cross-links. */
export function sameTopicElsewhere(entry: LocalityTopic, data: Data = defaultData) {
  return getPublishedLocalityTopics(data).filter(
    (e) => e.citySlug === entry.citySlug && e.topicSlug === entry.topicSlug && e.localitySlug !== entry.localitySlug,
  );
}

/** Canonical URL helpers — one URL per piece of content. */
export const pseoPaths = {
  city: (city: string) => `/service-areas/${city}`,
  locality: (city: string, locality: string) => `/service-areas/${city}/${locality}`,
  localityTopic: (city: string, locality: string, topic: string) => `/service-areas/${city}/${locality}/${topic}`,
  cityService: (city: string, service: string) => `/service-areas/${city}/${service}`,
  /** City × material pages live under /scrap-buyers; /service-areas/{city}/{material} redirects here. */
  cityMaterial: (city: string, material: string) => `/scrap-buyers/${city}/${material}`,
  scrapBuyersCity: (city: string) => `/scrap-buyers/${city}`,
};
