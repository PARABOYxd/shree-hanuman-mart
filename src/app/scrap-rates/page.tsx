import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMaterial } from "@/lib/catalog";
import { formatPostDate } from "@/lib/blog";
import { formatInr, getPublishedRates } from "@/lib/rates";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { ContentSections } from "@/components/sections/ContentSections";
import { FAQSection } from "@/components/sections/FAQSection";
import { ratesPageFaqs, ratesPageSections } from "@/data/rates-page";
import { CoreAreaLinks } from "@/components/sections/CoreAreaLinks";
import { Container } from "@/components/shared/Container";

/**
 * Indicative scrap rates in Mumbai. Exists only while the owner keeps
 * src/data/rates.ts filled and recent; otherwise this route 404s.
 */
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  const rates = getPublishedRates();
  if (!rates) return { title: "Page not found", robots: { index: false } };
  const quoted = [
    ["copper", "copper-scrap"],
    ["iron", "iron-scrap"],
    ["raddi", "paper-scrap"],
  ]
    .map(([label, slug]) => {
      const r = rates.items.find((i) => i.materialSlug === slug);
      return r && `${label} ${formatInr(r.min)}–${formatInr(r.max)}/${r.unit}`;
    })
    .filter(Boolean)
    .join(", ");
  return buildMetadata({
    title: "Scrap Rates Today in Mumbai – Copper, Iron, Raddi per Kg",
    absoluteTitle: true,
    description: `Mumbai scrap rates (${formatPostDate(rates.updatedAt)}): ${quoted}. Free pickup — send photos on WhatsApp for an exact quote.`,
    path: "/scrap-rates",
  });
}

export default function ScrapRatesPage() {
  const rates = getPublishedRates();
  if (!rates) notFound();

  return (
    <>
      <PageHero
        title="Scrap rates in Mumbai"
        intro={`Indicative Mumbai rate ranges, updated ${formatPostDate(rates.updatedAt)}. Rates show a realistic min–max range because final price depends on grade, clean vs mixed condition, lot weight and pickup access — send photos on WhatsApp for an exact quotation.`}
        crumbs={[{ name: "Scrap rates", path: "/scrap-rates" }]}
        quoteHref="/bulk-scrap#quote"
        quoteLabel="Get an exact quotation"
        topic="today's scrap rates"
      />
      <section className="py-14 sm:py-18">
        <Container className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold text-forest">
            Last updated: <time dateTime={rates.updatedAt}>{formatPostDate(rates.updatedAt)}</time>
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Indicative scrap rates in Mumbai</caption>
              <thead>
                <tr className="border-b-2 border-forest text-sm uppercase tracking-[0.1em] text-forest">
                  <th scope="col" className="py-3 pr-4">Material</th>
                  <th scope="col" className="py-3 pr-4">Grade</th>
                  <th scope="col" className="py-3 text-right">Indicative range</th>
                </tr>
              </thead>
              <tbody>
                {rates.items.map((r) => {
                  const m = getMaterial(r.materialSlug);
                  return (
                    <tr key={`${r.materialSlug}-${r.grade}`} className="border-b border-rule">
                      <td className="py-3.5 pr-4 font-semibold text-ink">
                        {m ? (
                          <div>
                            <Link href={`/scrap-rates/${m.slug}`} className="hover:text-accent-strong hover:underline">
                              {m.name}
                            </Link>
                            {m.localAliases && m.localAliases.length > 0 && (
                              <span className="mt-0.5 block text-xs font-normal text-muted">
                                {m.localAliases.slice(0, 3).join(" · ")}
                              </span>
                            )}
                          </div>
                        ) : (
                          r.materialSlug
                        )}
                      </td>
                      <td className="py-3.5 pr-4 text-ink-soft">{r.grade}</td>
                      <td className="py-3.5 text-right font-display font-bold tabular-nums text-ink">
                        {r.min === r.max ? formatInr(r.min) : `${formatInr(r.min)}–${formatInr(r.max)}`} / {r.unit}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-sm text-muted">
            Rates are indicative ranges for Mumbai pickups and are not an offer. Clean, sorted bulk lots sit near the top of the range;
            small, mixed or hard-to-access pickups sit lower. Scrap prices follow commodity markets — see{" "}
            <Link href="/blog/why-scrap-rates-change" className="underline">why scrap rates change</Link>.
          </p>
        </Container>
      </section>
      <ContentSections sections={ratesPageSections} />
      <FAQSection faqs={ratesPageFaqs} title="Scrap rates: common questions" />
      <CoreAreaLinks title="Free pickup for your scrap" />
      <CTASection title="Want an exact price for your lot?" />
    </>
  );
}
