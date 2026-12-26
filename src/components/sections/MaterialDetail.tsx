import { CircleAlert } from "lucide-react";
import type { Faq, Material } from "@/types/catalog";
import type { Crumb } from "@/lib/seo/schema";
import { serviceSchema } from "@/lib/seo/schema";
import { resolveServices } from "@/lib/catalog";
import { getPublishedRatesForMaterial } from "@/lib/rates";
import type { City } from "@/types/location";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/shared/Container";
import { PageHero } from "./PageHero";
import { QuickAnswer } from "./QuickAnswer";
import { materialAnswer } from "@/lib/seo/answers";
import { TwoLists } from "./TwoLists";
import { ProcessSection } from "./ProcessSection";
import { EnquirySection } from "./EnquirySection";
import { FAQSection } from "./FAQSection";
import { CoreAreaLinks } from "@/components/sections/CoreAreaLinks";
import { RelatedLinks } from "./RelatedLinks";
import { CTASection } from "./CTASection";
import { ContentSections } from "./ContentSections";
import { LiveRateTable } from "./LiveRateTable";

const quoteSteps = [
  { title: "Describe the material", body: "Type, form and an approximate weight or count. Mention anything attached or mixed in." },
  { title: "Send photos", body: "Clear photos of the lot, and close-ups that show the grade and condition." },
  { title: "Get a quotation", body: "We assess the grade and quantity and quote for the lot at current market conditions." },
];

export function MaterialDetail({
  material,
  path,
  crumbs,
  title,
  intro,
  extraFaqs = [],
  city,
}: {
  material: Material;
  path: string;
  crumbs: Crumb[];
  title?: string;
  intro?: string[];
  extraFaqs?: Faq[];
  city?: City;
}) {
  const context = city ? `${material.name}, ${city.name}` : material.name;
  const materialRates = getPublishedRatesForMaterial(material.slug);
  return (
    <>
      <JsonLd
        data={serviceSchema(
          { name: `${material.name} buying`, metaDescription: material.metaDescription },
          path,
          city ? [city] : undefined,
        )}
      />
      <PageHero title={title ?? material.h1} intro={intro ?? material.intro} crumbs={crumbs} image={material.image} topic={context.toLowerCase()} />

      {!city && material.liveRate && (
        <LiveRateTable title={`${material.name} rate today in Mumbai`} materialSlugs={material.liveRate.tableSlugs} />
      )}

      <QuickAnswer {...materialAnswer(material, city)} />

      {material.localAliases && material.localAliases.length > 0 && (
        <section className="border-b border-rule bg-white py-4" aria-label="Local names">
          <Container className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink-soft">
            <span className="font-semibold text-forest">Also searched as:</span>
            {material.localAliases.map((alias) => (
              <span key={alias} className="rounded-full border border-rule bg-paper px-3 py-0.5 font-medium text-ink">
                {alias}
              </span>
            ))}
          </Container>
        </section>
      )}

      {material.regulatoryNote && (
        <section className="border-b border-rule bg-signal/10">
          <Container className="flex gap-4 py-7">
            <CircleAlert className="mt-0.5 size-6 shrink-0 text-forest" aria-hidden="true" />
            <div>
              <h2 className="font-display text-lg font-bold text-ink">Regulated material</h2>
              <p className="mt-1 max-w-3xl leading-relaxed text-ink-soft">{material.regulatoryNote}</p>
            </div>
          </Container>
        </section>
      )}

      {city ? (
        // City pages keep only what is specific to the city. The full material
        // guide lives on /materials/[slug], so the two pages do not duplicate each other.
        <section className="border-y border-rule bg-white py-14 sm:py-18">
          <Container className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="text-2xl font-bold text-ink sm:text-[1.85rem]">What we buy</h2>
              <ul className="mt-6 space-y-2.5">
                {material.examples.map((e) => (
                  <li key={e} className="border-l-2 border-accent pl-4 leading-relaxed text-ink-soft">
                    {e}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-ink sm:text-[1.85rem]">Where in {city.name} we collect</h2>
              <ul className="mt-6 space-y-2.5">
                {city.coveredAreas.map((a) => (
                  <li key={a} className="border-l-2 border-accent pl-4 leading-relaxed text-ink-soft">
                    {a}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[0.95rem] text-muted">
                What affects the value, and what to share for a bulk quotation:{" "}
                <Link href={`/materials/${material.slug}`} className="font-semibold text-accent-strong underline">
                  {material.name} guide
                </Link>
                {materialRates && (
                  <>
                    {" "}
                    · today&apos;s range:{" "}
                    <Link href={`/scrap-rates/${material.slug}`} className="font-semibold text-accent-strong underline">
                      {material.name} rates
                    </Link>
                  </>
                )}
                .
              </p>
            </div>
          </Container>
        </section>
      ) : (
        <>
        <TwoLists
          left={{ title: "Common examples", items: material.examples }}
          right={{ title: "Where it is usually found", items: material.foundIn }}
        />

        <section className="border-y border-rule bg-white py-16 sm:py-20">
          <Container className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div>
              <h2 className="text-2xl font-bold text-ink sm:text-[1.85rem]">What to share for a bulk quotation</h2>
              <ol className="mt-6 space-y-3.5">
                {material.bulkRequirements.map((r, i) => (
                  <li key={r} className="flex gap-4 leading-relaxed text-ink-soft">
                    <span className="font-display font-bold tabular-nums text-accent-strong">{String(i + 1).padStart(2, "0")}</span>
                    {r}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-ink sm:text-[1.85rem]">What affects the value</h2>
              <ul className="mt-6 space-y-3.5">
                {material.valuationFactors.map((v) => (
                  <li key={v} className="border-l-2 border-accent pl-4 leading-relaxed text-ink-soft">
                    {v}
                  </li>
                ))}
              </ul>
              {materialRates ? (
                <p className="mt-6 text-[0.95rem] text-muted">
                  See today&apos;s indicative Mumbai range on our{" "}
                  <Link href={`/scrap-rates/${material.slug}`} className="font-semibold text-accent-strong underline">
                    {material.name} rate page
                  </Link>
                  .
                </p>
              ) : (
                <p className="mt-6 text-[0.95rem] text-muted">
                  We do not publish fixed rates because scrap markets move often, so every lot is quoted on its actual grade and quantity.
                </p>
              )}
            </div>
          </Container>
        </section>
        {material.extraSections && <ContentSections sections={material.extraSections} />}
        </>
      )}

      <ProcessSection steps={quoteSteps} title={`How to get a quotation for ${material.name.toLowerCase()}`} />
      <EnquirySection form="bulk" context={context} defaults={{ scrapCategory: material.scrapCategory }} />
      <FAQSection faqs={city ? extraFaqs : [...extraFaqs, ...material.faqs]} title={`${material.name}: common questions`} />
      <RelatedLinks services={resolveServices(material.relatedServices)} materials={[]} />
      {!city && <CoreAreaLinks title={`${material.name} pickup near you`} />}
      <CTASection title={`Have ${material.name.toLowerCase()} to sell?`} quoteHref="#quote" quoteLabel="Fill in the quotation form" topic={context.toLowerCase()} />
    </>
  );
}
