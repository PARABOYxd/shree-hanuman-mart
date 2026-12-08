import Link from "next/link";
import { MapPin } from "lucide-react";
import { absoluteUrl, getSiteUrl, siteConfig } from "@/config/site";
import { getLocalityTopic, getLocationMaterial, getLocationService, nearbyLocalities, pseoPaths, topicsInLocality } from "@/lib/pseo";
import { getPublishedMaterials } from "@/lib/catalog";
import { getPublishedRates } from "@/lib/rates";
import type { City, Locality } from "@/types/location";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/shared/Container";
import { PageHero } from "./PageHero";
import { QuickAnswer } from "./QuickAnswer";
import { localityAnswer } from "@/lib/seo/answers";
import { ServicesSection } from "./ServicesSection";
import { EnquirySection } from "./EnquirySection";
import { FAQSection } from "./FAQSection";
import { CTASection } from "./CTASection";

/** Neighbourhood page: /service-areas/{city}/{locality}. */
export function LocalityDetail({ city, locality }: { city: City; locality: Locality }) {
  const path = pseoPaths.locality(city.slug, locality.slug);
  const place = `${locality.name}, ${city.name}`;
  const nearby = nearbyLocalities(locality);
  const [lead, ...rest] = locality.localContent;
  const topics = topicsInLocality(city.slug, locality.slug);
  /** Most specific page for a service or material in this area: area page → Mumbai page → catalog page. */
  const hrefFor = (slug: string, cityHref: string | null, fallback: string) =>
    getLocalityTopic(city.slug, locality.slug, slug)
      ? pseoPaths.localityTopic(city.slug, locality.slug, slug)
      : (cityHref ?? fallback);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Scrap buying and clearance in ${place}`,
          description: locality.seoDescription,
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
        title={`Scrap buyers and clearance in ${locality.name}`}
        intro={lead}
        crumbs={[
          { name: "Service areas", path: "/service-areas" },
          { name: city.name, path: pseoPaths.city(city.slug) },
          { name: locality.name, path },
        ]}
        topic={`scrap collection in ${place}`}
        quoteLabel={locality.form === "property" ? "Get a clearance quote" : "Get a quotation"}
      />

      <QuickAnswer {...localityAnswer(city, locality)} />

      <section className="py-14 sm:py-18" aria-labelledby="coverage-title">
        <Container className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
            {rest.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <div>
            <h2 id="coverage-title" className="font-display text-xl font-bold text-ink">
              Where we collect in {locality.name}
            </h2>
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
            <p className="mt-6 text-sm text-muted">
              Nearby but not listed? Send your PIN code and we will confirm.
            </p>
            {!locality.featured && (
              <p className="mt-2 text-sm text-muted">
                {locality.name} is outside our core area (Lower Parel to Khar Road), so we collect loads worth{" "}
                {siteConfig.minLoadOutsideCore} or more here.
              </p>
            )}
          </div>
        </Container>
      </section>

      {topics.length > 0 && (
        <section className="border-t border-rule py-12 sm:py-14" aria-labelledby="popular-title">
          <Container>
            <h2 id="popular-title" className="text-[1.75rem] font-bold leading-tight text-ink sm:text-4xl">
              Most asked for in {locality.name}
            </h2>
            <ul className="mt-6 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {topics.map((t) => (
                <li key={t.topicSlug} className="border-t border-rule">
                  <Link
                    href={pseoPaths.localityTopic(city.slug, locality.slug, t.topicSlug)}
                    className="block py-3.5 font-semibold text-ink hover:text-accent-strong"
                  >
                    {t.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="border-y border-rule bg-white py-14 sm:py-18" aria-labelledby="buy-title">
        <Container>
          <h2 id="buy-title" className="text-[1.75rem] font-bold leading-tight text-ink sm:text-4xl">
            What we buy in {locality.name}
          </h2>
          <p className="mt-3 max-w-2xl text-lg text-muted">
            Kabadiwala, bhangarwala and raddiwala pickup in {locality.name} — from one old AC or household raddi to a full godown.
            {getPublishedRates() && (
              <>
                {" "}
                <Link href="/scrap-rates" className="font-semibold text-accent-strong underline">
                  Check today&apos;s Mumbai rate ranges
                </Link>
                .
              </>
            )}
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-4">
            {getPublishedMaterials().map((m) => (
              <li key={m.slug} className="border-t border-rule">
                <Link
                  href={hrefFor(
                    m.slug,
                    getLocationMaterial(city.slug, m.slug) ? pseoPaths.cityMaterial(city.slug, m.slug) : null,
                    `/materials/${m.slug}`,
                  )}
                  prefetch={false}
                  className="block py-3 font-semibold text-ink hover:text-accent-strong"
                >
                  <span>{m.name}</span>
                  {m.localAliases && m.localAliases.length > 0 && (
                    <span className="mt-0.5 block text-xs font-normal text-muted">
                      {m.localAliases.slice(0, 2).join(" / ")}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/services/home-scrap-pickup"
            className="mt-6 inline-block font-semibold text-accent-strong underline-offset-4 hover:underline"
          >
            Home scrap pickup in {locality.name}
          </Link>
        </Container>
      </section>

      <ServicesSection
        title={`Services in ${locality.name}`}
        intro={`Everything ${siteConfig.name} offers is available in ${locality.name}. Choose a service for details, or send your requirement directly.`}
        hrefFor={(s) =>
          hrefFor(s.slug, getLocationService(city.slug, s.slug) ? pseoPaths.cityService(city.slug, s.slug) : null, `/services/${s.slug}`)
        }
      />

      <EnquirySection
        form={locality.form ?? "bulk"}
        context={place}
        title={locality.form === "property" ? `Clearance quotation in ${locality.name}` : `Scrap quotation in ${locality.name}`}
      />

      <FAQSection faqs={locality.faqs} title={`${locality.name}: common questions`} />

      <section className="border-t border-rule py-12 sm:py-14" aria-labelledby="nearby-title">
        <Container>
          <h2 id="nearby-title" className="text-2xl font-bold text-ink">
            Nearby areas
          </h2>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
            {nearby.map((n) => (
              <li key={n.slug}>
                <Link href={pseoPaths.locality(city.slug, n.slug)} className="font-semibold text-accent-strong hover:underline">
                  Scrap buyers in {n.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href={pseoPaths.city(city.slug)} className="font-semibold text-accent-strong hover:underline">
                All areas in {city.name}
              </Link>
            </li>
          </ul>
        </Container>
      </section>

      <CTASection
        title={`Scrap to sell or a space to clear in ${locality.name}?`}
        quoteHref="#quote"
        quoteLabel="Fill in the quotation form"
        topic={`scrap collection in ${place}`}
      />
    </>
  );
}
