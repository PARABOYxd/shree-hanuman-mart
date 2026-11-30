import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMaterial } from "@/lib/catalog";
import { formatPostDate } from "@/lib/blog";
import { formatInr, getPublishedRates } from "@/lib/rates";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/shared/Container";

/**
 * Indicative scrap rates in Mumbai. Exists only while the owner keeps
 * src/data/rates.ts filled and recent; otherwise this route 404s.
 */
export function generateMetadata(): Metadata {
  const rates = getPublishedRates();
  if (!rates) return { title: "Page not found", robots: { index: false } };
  return buildMetadata({
    title: "Scrap Rate Today in Mumbai — Copper, Iron, Raddi Price List",
    description: `Indicative scrap rates in Mumbai, updated ${formatPostDate(rates.updatedAt)}: copper, brass, aluminium, iron, steel, raddi, plastic. Final price depends on grade and quantity.`,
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
        intro={`Indicative rates, updated ${formatPostDate(rates.updatedAt)}. The final price for your lot depends on grade, condition, quantity and the market on the day — send photos for an exact quotation.`}
        crumbs={[{ name: "Scrap rates", path: "/scrap-rates" }]}
        quoteHref="/bulk-scrap#quote"
        quoteLabel="Get an exact quotation"
        topic="today's scrap rates"
      />
      <section className="py-14 sm:py-18">
        <Container className="max-w-4xl">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Indicative scrap rates in Mumbai</caption>
              <thead>
                <tr className="border-b-2 border-forest text-sm uppercase tracking-[0.1em] text-forest">
                  <th scope="col" className="py-3 pr-4">Material</th>
                  <th scope="col" className="py-3 pr-4">Grade</th>
                  <th scope="col" className="py-3 text-right">Indicative rate</th>
                </tr>
              </thead>
              <tbody>
                {rates.items.map((r) => {
                  const m = getMaterial(r.materialSlug);
                  return (
                    <tr key={`${r.materialSlug}-${r.grade}`} className="border-b border-rule">
                      <td className="py-3.5 pr-4 font-semibold text-ink">
                        {m ? (
                          <Link href={`/materials/${m.slug}`} className="hover:text-accent-strong hover:underline">
                            {m.name}
                          </Link>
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
            Rates are indicative for bulk quantities in Mumbai and are not an offer. Scrap prices follow commodity markets and
            change frequently. See <Link href="/blog/why-scrap-rates-change" className="underline">why scrap rates change</Link>.
          </p>
        </Container>
      </section>
      <CTASection title="Want an exact price for your lot?" />
    </>
  );
}
