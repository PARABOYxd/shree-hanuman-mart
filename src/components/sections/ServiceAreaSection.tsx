import Link from "next/link";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { featuredLocalities, getPublishedCities, localitiesInCity, pseoPaths } from "@/lib/pseo";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { WhatsAppButton } from "@/components/shared/ContactButtons";

/**
 * Service coverage. Lists only verified cities and areas — core (featured)
 * areas first — and falls back to asking for a PIN code when none are set.
 */
export function ServiceAreaSection() {
  const cities = getPublishedCities();
  return (
    <section className="border-y border-rule bg-paper-deep/60 py-16 sm:py-20" aria-labelledby="area-title">
      <Container>
        <SectionHeading
          id="area-title"
          title="Where we collect"
          intro={
            siteConfig.coverageSummary ??
            "Collection depends on the location and size of the lot. Share your pickup location and PIN code with your enquiry and we will confirm whether we can collect from your site."
          }
        />
        {cities.length > 0 ? (
          cities.map((c) => {
            const core = featuredLocalities(c.slug);
            const others = localitiesInCity(c.slug).filter((l) => !l.featured);
            return (
              <div key={c.slug} className="mt-10">
                {core.length > 0 && (
                  <>
                    <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-forest">
                      Core area — {c.name}
                    </h3>
                    <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4 lg:grid-cols-7">
                      {core.map((a) => (
                        <li key={a.slug}>
                          <Link
                            href={pseoPaths.locality(c.slug, a.slug)}
                            className="inline-flex items-center gap-1.5 font-display text-lg font-bold text-ink hover:text-accent-strong"
                          >
                            <MapPin className="size-4 text-accent" aria-hidden="true" />
                            {a.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {others.length > 0 && (
                  <>
                    <h3 className="mt-9 text-sm font-semibold uppercase tracking-[0.14em] text-forest">Also across {c.name}</h3>
                    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem]">
                      {others.map((a) => (
                        <li key={a.slug}>
                          <Link
                            href={pseoPaths.locality(c.slug, a.slug)}
                            prefetch={false}
                            className="text-ink-soft hover:text-accent-strong hover:underline"
                          >
                            {a.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                <Link href={pseoPaths.city(c.slug)} className="mt-8 inline-block font-semibold text-accent-strong hover:underline">
                  Scrap collection across {c.name}
                </Link>
              </div>
            );
          })
        ) : (
          <div className="mt-10 max-w-xl border-l-4 border-forest bg-white px-6 py-6">
            <p className="font-display text-lg font-bold text-ink">Not sure if we cover your area?</p>
            <p className="mt-2 text-ink-soft">Send your PIN code on WhatsApp and we will confirm before you fill anything else in.</p>
            <WhatsAppButton
              placement="service-area"
              topic="whether you collect from my area (PIN code: ______)"
              label="Check my area"
              className="mt-5"
            />
          </div>
        )}
      </Container>
    </section>
  );
}
