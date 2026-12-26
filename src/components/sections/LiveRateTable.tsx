import Link from "next/link";
import { getMaterial } from "@/lib/catalog";
import { formatPostDate } from "@/lib/blog";
import { formatInr, getPublishedRates } from "@/lib/rates";
import { Container } from "@/components/shared/Container";

/**
 * Today's indicative rates for a few materials, from src/data/rates.ts.
 * Renders nothing when rates are stale, so no outdated price is ever shown.
 */
export function LiveRateTable({ title, materialSlugs }: { title: string; materialSlugs: string[] }) {
  const rates = getPublishedRates();
  const rows = rates ? rates.items.filter((r) => materialSlugs.includes(r.materialSlug)) : [];
  if (!rates || rows.length === 0) return null;
  rows.sort((a, b) => materialSlugs.indexOf(a.materialSlug) - materialSlugs.indexOf(b.materialSlug));

  return (
    <section className="border-b border-rule bg-white py-10 sm:py-12" aria-labelledby="live-rate-title">
      <Container className="max-w-4xl">
        <h2 id="live-rate-title" className="text-2xl font-bold text-ink sm:text-3xl">
          {title}
        </h2>
        <p className="mt-2 text-sm text-muted">Last updated: {formatPostDate(rates.updatedAt)}</p>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{title}</caption>
            <thead>
              <tr className="border-b-2 border-forest text-sm uppercase tracking-[0.1em] text-forest">
                <th scope="col" className="py-3 pr-4">Grade</th>
                <th scope="col" className="py-3 text-right">Indicative range</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const m = getMaterial(r.materialSlug);
                return (
                  <tr key={`${r.materialSlug}-${r.grade}`} className="border-b border-rule">
                    <td className="py-3.5 pr-4">
                      <span className="font-semibold text-ink">{r.grade}</span>
                      {m && (
                        <Link href={`/scrap-rates/${m.slug}`} prefetch={false} className="mt-0.5 block text-xs text-accent-strong hover:underline">
                          {m.name} rate details
                        </Link>
                      )}
                    </td>
                    <td className="py-3.5 text-right font-display font-bold tabular-nums text-ink">
                      {r.min === r.max ? formatInr(r.min) : `${formatInr(r.min)}–${formatInr(r.max)}`} / {r.unit}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-muted">
          Indicative Mumbai ranges, not an offer. Clean, sorted bulk lots sit near the top of the range. Send photos on WhatsApp for
          an exact quote.
        </p>
      </Container>
    </section>
  );
}
