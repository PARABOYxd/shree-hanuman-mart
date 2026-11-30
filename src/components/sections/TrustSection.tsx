import { Check } from "lucide-react";
import { siteConfig, yearsInBusiness } from "@/config/site";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

/**
 * "Why Shree Hanuman Mart". Content comes from siteConfig (commitments and
 * pickupPromises), which the owner confirms — no invented statistics, ratings
 * or certifications.
 */
export function TrustSection({ title = "Why businesses work with Shree Hanuman Mart" }: { title?: string }) {
  const intro = `${
    siteConfig.foundedYear
      ? `${yearsInBusiness()}+ years in the scrap trade, from our shop in Mahim since ${siteConfig.foundedYear}. `
      : ""
  }Selling scrap should be simple and fair. This is how we approach every enquiry.`;

  return (
    <section className="py-16 sm:py-22" aria-labelledby="trust-title">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          <SectionHeading id="trust-title" title={title} intro={intro} />
          <ul className="mt-8 space-y-3">
            {siteConfig.pickupPromises.map((p) => (
              <li key={p} className="flex gap-3 font-semibold text-ink">
                <Check className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <dl className="grid content-start gap-x-10 gap-y-9 sm:grid-cols-2">
          {siteConfig.commitments.map((c) => (
            <div key={c.title} className="border-t border-ink/20 pt-5">
              <dt className="font-display text-lg font-bold text-ink">{c.title}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{c.body}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
