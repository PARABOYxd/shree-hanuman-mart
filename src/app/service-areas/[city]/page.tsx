import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMaterial, getService } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo/metadata";
import { serviceSchema } from "@/lib/seo/schema";
import { featuredLocalities, getCity, getPublishedCities, localitiesByZone, materialsInCity, pseoPaths, servicesInCity } from "@/lib/pseo";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { QuickAnswer } from "@/components/sections/QuickAnswer";
import { cityAnswer } from "@/lib/seo/answers";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/shared/Container";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedCities().map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/service-areas/[city]">): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  return buildMetadata({
    title: `Scrap Dealer in ${city.name} — Bulk Scrap Buyers & Clearance`,
    description: city.description,
    path: pseoPaths.city(city.slug),
  });
}

export default async function CityPage({ params }: PageProps<"/service-areas/[city]">) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();
  const path = pseoPaths.city(city.slug);
  const services = servicesInCity(city.slug);
  const materials = materialsInCity(city.slug);
  const featured = featuredLocalities(city.slug);
  // Zones list the remaining areas; core areas are shown in their own block above.
  const zones = localitiesByZone(city.slug)
    .map(([zone, list]) => [zone, list.filter((l) => !l.featured)] as const)
    .filter(([, list]) => list.length > 0);

  return (
    <>
      <JsonLd data={serviceSchema({ name: `Scrap buying and clearance in ${city.name}`, metaDescription: city.description }, path, [city])} />
      <PageHero
        title={`Scrap buying and clearance in ${city.name}`}
        intro={city.localContent.slice(0, 1)}
        crumbs={[
          { name: "Service areas", path: "/service-areas" },
          { name: city.name, path },
        ]}
        topic={`scrap collection in ${city.name}`}
      />
      <QuickAnswer {...cityAnswer(city)} />
      <section className="py-14 sm:py-18">
        <Container className="max-w-4xl space-y-5 text-lg leading-relaxed text-ink-soft">
          {city.localContent.slice(1).map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </Container>
      </section>

      {featured.length > 0 && (
        <section className="bg-forest py-14 text-paper sm:py-18" aria-labelledby="core-title">
          <Container>
            <h2 id="core-title" className="text-[1.75rem] font-bold leading-tight sm:text-4xl">
              Core area: {featured[0].name} to {featured[featured.length - 1].name}
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-paper/75">
              Our main collection area in {city.name}. Choose your neighbourhood for local details.
            </p>
            <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((l) => (
                <li key={l.slug} className="border-t-2 border-signal pt-4">
                  <Link href={pseoPaths.locality(city.slug, l.slug)} className="group block">
                    <span className="font-display text-xl font-bold text-paper group-hover:underline">{l.name}</span>
                    <span className="mt-1 block text-sm text-paper/70">
                      {l.sides.map((s) => s.places.slice(0, 2).join(", ")).join(" · ")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className="py-14 sm:py-18" aria-labelledby="areas-title">
        <Container>
          <h2 id="areas-title" className="text-[1.75rem] font-bold text-ink sm:text-4xl">
            {featured.length > 0 ? `Across ${city.name}` : `Areas covered in ${city.name}`}
          </h2>
          {zones.length > 0 ? (
            <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {zones.map(([zone, list]) => (
                <div key={zone}>
                  <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-forest">{zone}</h3>
                  <ul className="mt-3 border-b border-rule">
                    {list.map((l) => (
                      <li key={l.slug} className="border-t border-rule">
                        <Link href={pseoPaths.locality(city.slug, l.slug)} prefetch={false} className="group block py-2.5">
                          <span className="font-semibold text-ink group-hover:text-accent-strong">{l.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <ul className="mt-6 grid gap-2 text-ink-soft sm:grid-cols-3">
              {city.coveredAreas.map((a) => (
                <li key={a} className="border-l-2 border-accent pl-3">
                  {a}
                </li>
              ))}
            </ul>
          )}
          <p className="mt-8 text-muted">Area not listed? Send your PIN code on WhatsApp and we will confirm.</p>
        </Container>
      </section>

      {(services.length > 0 || materials.length > 0) && (
        <section className="border-y border-rule bg-white py-14 sm:py-18">
          <Container className="grid gap-12 md:grid-cols-2">
            {services.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-ink">Services in {city.name}</h2>
                <ul className="mt-5 border-b border-rule">
                  {services.map((e) => (
                    <li key={e.serviceSlug} className="border-t border-rule">
                      <Link href={pseoPaths.cityService(city.slug, e.serviceSlug)} className="block py-3.5 font-semibold text-ink hover:text-accent-strong">
                        {getService(e.serviceSlug)?.name} in {city.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {materials.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-ink">Materials we buy in {city.name}</h2>
                <ul className="mt-5 border-b border-rule">
                  {materials.map((e) => (
                    <li key={e.materialSlug} className="border-t border-rule">
                      <Link href={pseoPaths.cityMaterial(city.slug, e.materialSlug)} className="block py-3.5 font-semibold text-ink hover:text-accent-strong">
                        {getMaterial(e.materialSlug)?.name} buyers in {city.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Container>
        </section>
      )}
      {services.length === 0 && (
        <ServicesSection title={`Services in ${city.name}`} intro={`All ${city.name} enquiries are quoted individually. Choose a service for details.`} />
      )}
      <EnquirySection form="bulk" context={`Service area: ${city.name}`} />
      <FAQSection faqs={city.localFaqs} title={`Scrap collection in ${city.name}: questions`} />
      <CTASection topic={`scrap collection in ${city.name}`} quoteHref="#quote" quoteLabel="Fill in the quotation form" />
    </>
  );
}
