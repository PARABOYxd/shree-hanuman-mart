import Link from "next/link";
import { MapPin } from "lucide-react";
import { absoluteUrl, getSiteUrl } from "@/config/site";
import {
  getLocality,
  getLocationMaterial,
  getLocationService,
  pseoPaths,
  sameTopicElsewhere,
  topicsInLocality,
  type ResolvedTopic,
} from "@/lib/pseo";
import { localityTopicAnswer } from "@/lib/seo/answers";
import type { City, Locality, LocalityTopic } from "@/types/location";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/shared/Container";
import { PageHero } from "./PageHero";
import { QuickAnswer } from "./QuickAnswer";
import { TwoLists } from "./TwoLists";
import { EnquirySection } from "./EnquirySection";
import { FAQSection } from "./FAQSection";
import { CTASection } from "./CTASection";

/** Where the general page for a topic lives: the Mumbai combo page if there is one, else the catalog page. */
function generalHref(city: City, t: ResolvedTopic): string {
  if (t.kind === "service") {
    return getLocationService(city.slug, t.item.slug) ? pseoPaths.cityService(city.slug, t.item.slug) : `/services/${t.item.slug}`;
  }
  return getLocationMaterial(city.slug, t.item.slug) ? pseoPaths.cityMaterial(city.slug, t.item.slug) : `/materials/${t.item.slug}`;
}

/** Neighbourhood × service/material page: /service-areas/{city}/{locality}/{topic}. */
export function LocalityTopicDetail({
  city,
  locality,
  entry,
  topic,
}: {
  city: City;
  locality: Locality;
  entry: LocalityTopic;
  topic: ResolvedTopic;
}) {
  const path = pseoPaths.localityTopic(city.slug, locality.slug, entry.topicSlug);
  const place = `${locality.name}, ${city.name}`;
  const context = `${topic.item.name}, ${place}`;
  const [lead, ...moreIntro] = entry.intro;
  const siblings = topicsInLocality(city.slug, locality.slug).filter((t) => t.topicSlug !== entry.topicSlug);
  const elsewhere = sameTopicElsewhere(entry)
    .map((e) => ({ e, l: getLocality(e.citySlug, e.localitySlug) }))
    .filter((x): x is { e: LocalityTopic; l: Locality } => Boolean(x.l));

  const lists =
    topic.kind === "service"
      ? { left: { title: "Who this is for", items: topic.item.audience }, right: { title: "What we take", items: topic.item.accepts } }
      : { left: { title: "What we buy", items: topic.item.examples }, right: { title: "Where it usually comes from", items: topic.item.foundIn } };

  const form = topic.kind === "service" ? topic.item.form : "bulk";
  const defaults = topic.kind === "service" ? topic.item.formDefaults : { scrapCategory: topic.item.scrapCategory };

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: entry.h1,
          description: entry.seoDescription,
          url: absoluteUrl(path),
          provider: { "@id": `${getSiteUrl()}/#organization` },
          areaServed: {
            "@type": "Place",
            name: place,
            containedInPlace: { "@type": "City", name: city.name, containedInPlace: { "@type": "State", name: city.state } },
          },
        }}
      />
      <PageHero
        title={entry.h1}
        intro={lead}
        image={topic.item.image}
        crumbs={[
          { name: "Service areas", path: "/service-areas" },
          { name: city.name, path: pseoPaths.city(city.slug) },
          { name: locality.name, path: pseoPaths.locality(city.slug, locality.slug) },
          { name: topic.item.name, path },
        ]}
        topic={context.toLowerCase()}
        quoteLabel={form === "property" ? "Get a clearance quote" : "Get a quotation"}
      />

      <QuickAnswer {...localityTopicAnswer(city, locality, topic)} />

      <section className="py-14 sm:py-18" aria-labelledby="local-title">
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
            {moreIntro.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            <h2 id="local-title" className="pt-4 font-display text-2xl font-bold text-ink sm:text-3xl">
              How it works in {locality.name}
            </h2>
            {entry.local.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-ink">Where we collect in {locality.name}</h2>
            {locality.station && <p className="mt-1 text-sm text-muted">Nearest station: {locality.station}</p>}
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {locality.sides.map((side) => (
                <div key={side.name}>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-forest">
                    {locality.name} {side.name}
                  </h3>
                  <ul className="mt-3 space-y-2 text-ink-soft">
                    {side.places.map((p) => (
                      <li key={p} className="flex gap-2">
                        <MapPin className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <div className="border-y border-rule bg-white">
        <TwoLists
          left={lists.left}
          right={lists.right}
          note={topic.kind === "material" ? topic.item.regulatoryNote : undefined}
        />
      </div>

      <EnquirySection form={form} context={context} defaults={defaults} title={`Quotation for ${topic.item.name.toLowerCase()} in ${locality.name}`} />

      <FAQSection faqs={entry.faqs} title={`${entry.h1}: common questions`} />

      <section className="border-t border-rule py-12 sm:py-14" aria-labelledby="more-title">
        <Container className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 id="more-title" className="text-2xl font-bold text-ink">
              More in {locality.name}
            </h2>
            <ul className="mt-5 space-y-3">
              {siblings.map((s) => (
                <li key={s.topicSlug}>
                  <Link
                    href={pseoPaths.localityTopic(city.slug, locality.slug, s.topicSlug)}
                    prefetch={false}
                    className="font-semibold text-accent-strong hover:underline"
                  >
                    {s.h1}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={pseoPaths.locality(city.slug, locality.slug)} className="font-semibold text-accent-strong hover:underline">
                  All scrap services in {locality.name}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-ink">{topic.item.name} nearby</h2>
            <ul className="mt-5 space-y-3">
              {elsewhere.map(({ e, l }) => (
                <li key={e.localitySlug}>
                  <Link
                    href={pseoPaths.localityTopic(e.citySlug, e.localitySlug, e.topicSlug)}
                    prefetch={false}
                    className="font-semibold text-accent-strong hover:underline"
                  >
                    {topic.item.name} in {l.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={generalHref(city, topic)} prefetch={false} className="font-semibold text-accent-strong hover:underline">
                  {topic.item.name} across {city.name}
                </Link>
              </li>
            </ul>
          </div>
        </Container>
      </section>

      <CTASection
        title={`${topic.item.name} in ${locality.name}? Send photos for a quote.`}
        quoteHref="#quote"
        quoteLabel="Fill in the quotation form"
        topic={context.toLowerCase()}
      />
    </>
  );
}
