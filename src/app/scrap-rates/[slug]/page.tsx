import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMaterial, resolveServices } from "@/lib/catalog";
import { formatPostDate } from "@/lib/blog";
import { formatInr, getPublishedRateMaterialSlugs, getPublishedRatesForMaterial } from "@/lib/rates";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/sections/PageHero";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FAQSection } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { ContentSections } from "@/components/sections/ContentSections";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CoreAreaLinks } from "@/components/sections/CoreAreaLinks";
import { Container } from "@/components/shared/Container";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedRateMaterialSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/scrap-rates/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const material = getMaterial(slug);
  const rates = getPublishedRatesForMaterial(slug);
  if (!material || !rates) return { title: "Page not found", robots: { index: false } };
  // Keep the title near 60 characters: drop local names one by one if it runs long.
  const titleFor = (n: number) => {
    const a = material.localAliases?.slice(0, n).join(" / ");
    return `${a ? `${material.name} (${a})` : material.name} Rate Today in Mumbai`;
  };
  const title = [2, 1, 0].map(titleFor).find((t) => t.length <= 60) ?? titleFor(0);
  // Same for the description, kept to 155 characters.
  const descriptionFor = (n: number) => {
    const a = material.localAliases?.slice(0, n).join(" / ");
    const label = a ? `${material.name} (${a})` : material.name;
    return `Indicative ${label.toLowerCase()} scrap rate range in Mumbai, updated ${formatPostDate(rates.updatedAt)}. Clean vs mixed grade estimates — WhatsApp photos for exact quote.`;
  };
  const description = [2, 1, 0].map(descriptionFor).find((d) => d.length <= 155) ?? descriptionFor(0);
  return buildMetadata({
    title,
    description,
    path: `/scrap-rates/${slug}`,
  });
}

export default async function MaterialRatePage({ params }: PageProps<"/scrap-rates/[slug]">) {
  const { slug } = await params;
  const material = getMaterial(slug);
  const rates = getPublishedRatesForMaterial(slug);
  if (!material || !rates) notFound();

  const aliases = material.localAliases?.length ? ` (${material.localAliases.join(", ")})` : "";
  const faqs = [
    {
      question: `Why is the ${material.name.toLowerCase()} rate shown as a range instead of one fixed price?`,
      answer: `Scrap rate depends on purity, segregation, total weight and pickup access across Mumbai. Clean sorted bulk lots receive the upper end of the range, while mixed or smaller pickups fall towards the lower end.`,
    },
    ...(material.ratePage?.faqs ?? []),
    ...material.faqs,
  ];

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        title={`${material.name} rate in Mumbai`}
        intro={`Indicative Mumbai rate range${aliases}, updated ${formatPostDate(rates.updatedAt)}. Send photos and approximate quantity on WhatsApp for an exact quote.`}
        crumbs={[
          { name: "Scrap rates", path: "/scrap-rates" },
          { name: material.name, path: `/scrap-rates/${slug}` },
        ]}
        image={material.image}
        quoteHref="#quote"
        quoteLabel="Get an exact quotation"
        topic={`today's ${material.name.toLowerCase()} rate in Mumbai`}
      />
      <section className="py-14 sm:py-18">
        <Container className="max-w-4xl">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Indicative {material.name} rates in Mumbai</caption>
              <thead>
                <tr className="border-b-2 border-forest text-sm uppercase tracking-[0.1em] text-forest">
                  <th scope="col" className="py-3 pr-4">Grade / Type</th>
                  <th scope="col" className="py-3 text-right">Indicative range</th>
                </tr>
              </thead>
              <tbody>
                {rates.items.map((r) => (
                  <tr key={r.grade} className="border-b border-rule">
                    <td className="py-3.5 pr-4 font-semibold text-ink">{r.grade}</td>
                    <td className="py-3.5 text-right font-display font-bold tabular-nums text-ink">
                      {r.min === r.max ? formatInr(r.min) : `${formatInr(r.min)}–${formatInr(r.max)}`} / {r.unit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link href={`/materials/${material.slug}`} className="font-semibold text-accent-strong hover:underline">
              Full {material.name} buying guide →
            </Link>
            <Link href="/scrap-rates" className="font-semibold text-accent-strong hover:underline">
              All Mumbai scrap rates →
            </Link>
          </div>
        </Container>
      </section>
      {material.ratePage && <ContentSections sections={material.ratePage.sections} />}
      <EnquirySection form="bulk" context={`${material.name} rate enquiry (Mumbai)`} defaults={{ scrapCategory: material.scrapCategory }} />
      <FAQSection faqs={faqs} title={`${material.name} rate: common questions`} />
      <RelatedLinks services={resolveServices(material.relatedServices)} materials={[]} />
      <CoreAreaLinks title={`${material.name} pickup near you`} />
      <CTASection title={`Sell ${material.name.toLowerCase()} in Mumbai`} quoteHref="#quote" quoteLabel="Get an exact quotation" />
    </>
  );
}
