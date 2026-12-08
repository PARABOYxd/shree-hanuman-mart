import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getMaterial } from "@/lib/catalog";
import { formatInr, getPublishedRates } from "@/lib/rates";
import { formatPostDate } from "@/lib/blog";
import { Container } from "@/components/shared/Container";

const FEATURED = ["copper-scrap", "brass-scrap", "aluminium-scrap", "iron-scrap", "paper-scrap", "cardboard-scrap"];

/** Dated strip of a few indicative rates; renders nothing while rates are unpublished or stale. */
export function RatesStrip() {
  const rates = getPublishedRates();
  if (!rates) return null;
  const rows = FEATURED.map((slug) => rates.items.find((i) => i.materialSlug === slug)).filter(
    (r): r is NonNullable<typeof r> => Boolean(r),
  );
  if (rows.length === 0) return null;

  return (
    <section className="border-b border-rule bg-paper-deep" aria-labelledby="rates-strip-title">
      <Container className="py-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 id="rates-strip-title" className="text-sm font-semibold uppercase tracking-[0.14em] text-forest">
            Scrap rates today · {formatPostDate(rates.updatedAt)}
          </h2>
          <Link href="/scrap-rates" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-strong hover:underline">
            All rates <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-6">
          {rows.map((r) => (
            <li key={r.materialSlug}>
              <Link href={`/scrap-rates/${r.materialSlug}`} className="group block">
                <span className="block text-sm text-muted group-hover:text-accent-strong">
                  {getMaterial(r.materialSlug)?.name ?? r.materialSlug}
                </span>
                <span className="block font-display text-lg font-bold text-ink">
                  {formatInr(r.min)}–{formatInr(r.max)}
                  <span className="text-sm font-normal text-muted">/{r.unit}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted">Indicative ranges. The final price depends on grade, quantity and pickup location.</p>
      </Container>
    </section>
  );
}
