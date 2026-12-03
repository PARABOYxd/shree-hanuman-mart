import { describe, expect, it } from "vitest";
import {
  checkCity,
  checkLocality,
  checkLocalityTopic,
  featuredLocalities,
  getPublishedLocalityTopics,
  resolveTopic,
  topicsInLocality,
  getPublishedLocalities,
  nearbyLocalities,
  getPublishedCities,
  getPublishedLocationMaterials,
  getPublishedLocationServices,
  PSEO_RULES,
} from "@/lib/pseo";
import { services } from "@/data/services";
import { materials } from "@/data/materials";
import { cities, localities, localityTopics, locationMaterials, locationServices } from "@/data/locations";
import type { City, Locality, LocalityTopic, LocationMaterial, LocationService } from "@/types/location";

const words = (n: number) => Array.from({ length: n }, (_, i) => `word${i}`).join(" ");

const goodCity: City = {
  slug: "testville",
  name: "Testville",
  state: "Test State",
  serviceCoverageStatus: "confirmed",
  description: "Fixture city.",
  localContent: [words(PSEO_RULES.minCityWords)],
  coveredAreas: ["Industrial Estate"],
  localFaqs: [
    { question: "q1", answer: "a1" },
    { question: "q2", answer: "a2" },
  ],
  published: true,
};

const goodService: LocationService = {
  citySlug: "testville",
  serviceSlug: "warehouse-clearance",
  uniqueDescription: [words(PSEO_RULES.minComboWords)],
  localDetails: [],
  coverageConfirmed: true,
  published: true,
  seoTitle: "Warehouse clearance in Testville",
  seoDescription: "Fixture.",
};

const goodMaterial: LocationMaterial = {
  citySlug: "testville",
  materialSlug: "copper-scrap",
  uniqueContent: [words(PSEO_RULES.minComboWords)],
  coverageConfirmed: true,
  published: true,
  seoTitle: "Copper scrap buyers in Testville",
  seoDescription: "Fixture.",
};

const goodLocality: Locality = {
  citySlug: "testville",
  slug: "old-town",
  name: "Old Town",
  zone: "North",
  order: 1,
  sides: [{ name: "West", places: ["Market Road", "Mill Lane"] }],
  localContent: [words(PSEO_RULES.minLocalityWords)],
  faqs: [{ question: "q", answer: "a" }],
  coverageConfirmed: true,
  published: true,
  seoTitle: "Scrap buyers in Old Town",
  seoDescription: "Fixture.",
};

type Fixture = { cities: City[]; localities: Locality[]; locationServices: LocationService[]; locationMaterials: LocationMaterial[] };
const data = (overrides: Partial<Fixture> = {}): Fixture => ({
  cities: [goodCity],
  localities: [goodLocality],
  locationServices: [goodService],
  locationMaterials: [goodMaterial],
  ...overrides,
});

describe("city publishing gate", () => {
  it("publishes a complete, confirmed city", () => {
    expect(checkCity(goodCity)).toEqual({ ok: true });
  });

  it.each<[string, Partial<City>]>([
    ["unpublished", { published: false }],
    ["unverified coverage", { serviceCoverageStatus: "unverified" }],
    ["coverage on request only", { serviceCoverageStatus: "on-request" }],
    ["thin local content", { localContent: [words(20)] }],
    ["no covered areas", { coveredAreas: [] }],
    ["too few FAQs", { localFaqs: [{ question: "q", answer: "a" }] }],
    ["invalid slug", { slug: "Test Ville" }],
  ])("blocks a city with %s", (_, patch) => {
    expect(checkCity({ ...goodCity, ...patch }).ok).toBe(false);
  });

  it("de-duplicates cities by slug", () => {
    expect(getPublishedCities(data({ cities: [goodCity, { ...goodCity, name: "Dup" }] }))).toHaveLength(1);
  });
});

describe("combination publishing gate", () => {
  it("publishes valid combinations", () => {
    expect(getPublishedLocationServices(data())).toHaveLength(1);
    expect(getPublishedLocationMaterials(data())).toHaveLength(1);
  });

  it("never publishes a combination for an unpublished city", () => {
    const d = data({ cities: [{ ...goodCity, published: false }] });
    expect(getPublishedLocationServices(d)).toHaveLength(0);
    expect(getPublishedLocationMaterials(d)).toHaveLength(0);
  });

  it("blocks thin, unconfirmed or unknown-service combinations", () => {
    const d = data({
      locationServices: [
        { ...goodService, uniqueDescription: [words(10)] },
        { ...goodService, serviceSlug: "warehouse-clearance", coverageConfirmed: false },
        { ...goodService, serviceSlug: "does-not-exist" },
        { ...goodService, seoTitle: " " },
      ],
    });
    expect(getPublishedLocationServices(d)).toHaveLength(0);
  });

  it("de-duplicates combinations", () => {
    expect(getPublishedLocationServices(data({ locationServices: [goodService, goodService] }))).toHaveLength(1);
  });
});

describe("locality publishing gate", () => {
  it("publishes a complete locality", () => {
    expect(checkLocality(goodLocality, data())).toEqual({ ok: true });
  });

  it.each<[string, Partial<Locality>]>([
    ["thin content", { localContent: [words(30)] }],
    ["unconfirmed coverage", { coverageConfirmed: false }],
    ["too few places", { sides: [{ name: "West", places: ["One"] }] }],
    ["no FAQs", { faqs: [] }],
    ["a slug that clashes with a service", { slug: "warehouse-clearance" }],
    ["a slug that clashes with a material", { slug: "copper-scrap" }],
    ["an unpublished city", { citySlug: "nowhere" }],
  ])("blocks a locality with %s", (_, patch) => {
    expect(checkLocality({ ...goodLocality, ...patch }, data()).ok).toBe(false);
  });

  it("orders localities and links neighbours along a zone", () => {
    const a = { ...goodLocality, slug: "a", order: 1 };
    const b = { ...goodLocality, slug: "b", order: 2 };
    const c = { ...goodLocality, slug: "c", order: 3 };
    const d = data({ localities: [c, a, b] });
    expect(getPublishedLocalities(d).map((l) => l.slug)).toEqual(["a", "b", "c"]);
    expect(nearbyLocalities(b, d).map((l) => l.slug)).toEqual(["a", "c"]);
    expect(nearbyLocalities(a, d).map((l) => l.slug)).toEqual(["b"]);
  });
});

describe("shipped location data", () => {
  it("publishes Mumbai, Thane, Navi Mumbai and Bhiwandi with every area passing the gates", () => {
    expect(getPublishedCities().map((c) => c.slug)).toEqual(["mumbai", "thane", "navi-mumbai", "bhiwandi"]);
    for (const l of localities) expect(checkLocality(l), l.slug).toEqual({ ok: true });
    expect(getPublishedLocalities()).toHaveLength(localities.length);
    expect(new Set(localities.map((l) => l.slug)).size).toBe(localities.length);
  });

  it("keeps Lower Parel to Khar Road as the featured core, in route order", () => {
    expect(featuredLocalities("mumbai").map((l) => l.slug)).toEqual(["lower-parel", "prabhadevi", "dadar", "matunga", "mahim", "bandra", "khar"]);
  });

  it("orders zones South Mumbai, Western, Central, Harbour, then the other cities", () => {
    expect([...new Set(getPublishedLocalities().map((l) => l.zone))]).toEqual(["South Mumbai", "Western Line", "Central Line", "Harbour Line", "Navi Mumbai", "Thane"]);
  });

  it("gives every locality unique titles and descriptions", () => {
    const titles = localities.map((l) => l.seoTitle);
    const descs = localities.map((l) => l.seoDescription);
    expect(new Set(titles).size).toBe(titles.length);
    expect(new Set(descs).size).toBe(descs.length);
    for (const d of descs) expect(d.length, d).toBeLessThanOrEqual(170);
  });

  it("never reuses a service or material title on its city page", () => {
    const catalog = new Set([...services.map((s) => s.metaTitle), ...materials.map((m) => m.metaTitle)]);
    for (const e of [...locationServices, ...locationMaterials]) expect(catalog.has(e.seoTitle), e.seoTitle).toBe(false);
  });

  it("contains no entries that fail the gates silently (all entries are either valid or explicitly unpublished)", () => {
    for (const c of cities) if (c.published) expect(checkCity(c)).toEqual({ ok: true });
    expect(getPublishedLocationServices().length).toBe(locationServices.filter((e) => e.published).length);
    expect(getPublishedLocationMaterials().length).toBe(locationMaterials.filter((e) => e.published).length);
  });
});

describe("locality × topic pages (batch 1)", () => {
  const shingles = (text: string, n = 7) => {
    const w = text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
    const out = new Set<string>();
    for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(" "));
    return out;
  };
  const body = (t: LocalityTopic) => [...t.intro, ...t.local, ...t.faqs.flatMap((f) => [f.question, f.answer])].join(" ");

  it("publishes every entry, each passing the gate", () => {
    for (const t of localityTopics) expect(checkLocalityTopic(t), `${t.localitySlug}/${t.topicSlug}`).toEqual({ ok: true });
    expect(getPublishedLocalityTopics()).toHaveLength(localityTopics.length);
  });

  it("covers the seven core areas with five topics each, all different within an area", () => {
    for (const slug of ["lower-parel", "prabhadevi", "dadar", "matunga", "mahim", "bandra", "khar"]) {
      const topics = topicsInLocality("mumbai", slug).map((t) => t.topicSlug);
      expect(topics, slug).toHaveLength(5);
      expect(new Set(topics).size, slug).toBe(5);
      for (const t of topics) expect(resolveTopic(t), t).toBeTruthy();
    }
  });

  it("gives every page a unique H1, title and description", () => {
    for (const key of ["h1", "seoTitle", "seoDescription"] as const) {
      const values = localityTopics.map((t) => t[key]);
      expect(new Set(values).size, key).toBe(values.length);
    }
  });

  it("never repeats a paragraph or FAQ between pages", () => {
    const seen = new Map<string, string>();
    for (const t of localityTopics) {
      for (const p of [...t.intro, ...t.local, ...t.faqs.map((f) => f.question), ...t.faqs.map((f) => f.answer)]) {
        const id = `${t.localitySlug}/${t.topicSlug}`;
        expect(seen.get(p) ?? id, `"${p.slice(0, 50)}…" also on ${seen.get(p)}`).toBe(id);
        seen.set(p, id);
      }
    }
  });

  it("keeps pages substantially different from each other (shared 7-word phrases < 15%)", () => {
    const sets = localityTopics.map((t) => ({ id: `${t.localitySlug}/${t.topicSlug}`, s: shingles(body(t)) }));
    for (let i = 0; i < sets.length; i++) {
      for (let j = i + 1; j < sets.length; j++) {
        const a = sets[i], b = sets[j];
        let shared = 0;
        for (const x of a.s) if (b.s.has(x)) shared++;
        const ratio = shared / Math.min(a.s.size, b.s.size);
        expect(ratio, `${a.id} vs ${b.id}`).toBeLessThan(0.15);
      }
    }
  });

  it("keeps station pages different from each other too (shared 7-word phrases < 15%)", () => {
    const sets = localities.map((l) => ({
      id: l.slug,
      s: shingles([...l.localContent, ...l.faqs.flatMap((f) => [f.question, f.answer])].join(" ")),
    }));
    for (let i = 0; i < sets.length; i++) {
      for (let j = i + 1; j < sets.length; j++) {
        let shared = 0;
        for (const x of sets[i].s) if (sets[j].s.has(x)) shared++;
        expect(shared / Math.min(sets[i].s.size, sets[j].s.size), `${sets[i].id} vs ${sets[j].id}`).toBeLessThan(0.15);
      }
    }
  });

  it("rejects thin or unknown topic pages", () => {
    const good = localityTopics[0];
    expect(checkLocalityTopic({ ...good, intro: ["Too short."], local: [] }).ok).toBe(false);
    expect(checkLocalityTopic({ ...good, topicSlug: "gold-scrap" }).ok).toBe(false);
    expect(checkLocalityTopic({ ...good, localitySlug: "atlantis" }).ok).toBe(false);
    expect(checkLocalityTopic({ ...good, faqs: good.faqs.slice(0, 1) }).ok).toBe(false);
  });
});
