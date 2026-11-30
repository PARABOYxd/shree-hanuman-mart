import { siteConfig, yearsInBusiness } from "@/config/site";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

/**
 * "Why Shree Hanuman Mart". Content comes from siteConfig.commitments, which the
 * owner must confirm — no statistics, ratings or certifications are shown.
 */
export function TrustSection({ title = "Why businesses work with Shree Hanuman Mart" }: { title?: string }) {
  return (
    <section className="py-16 sm:py-22" aria-labelledby="trust-title">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHeading
          id="trust-title"
          title={title}
          intro={`${
            siteConfig.foundedYear
              ? `${yearsInBusiness()}+ years in the scrap trade, from our shop in Mahim since ${siteConfig.foundedYear}. `
              : ""
          }Selling scrap in bulk should be a clear commercial transaction. This is how we approach every enquiry.`}
        />
        <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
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
