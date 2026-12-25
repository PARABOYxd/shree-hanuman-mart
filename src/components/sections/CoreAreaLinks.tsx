import Link from "next/link";
import { MapPin } from "lucide-react";
import { featuredLocalities, getCity, pseoPaths } from "@/lib/pseo";
import { Container } from "@/components/shared/Container";

/**
 * Compact internal links to the core (featured) Mumbai area pages. Used on
 * pages that otherwise never link to a locality: FAQ, About, rates, material
 * pages and blog posts. Renders nothing while no core area is published.
 */
export function CoreAreaLinks({
  title = "Free pickup in our core areas",
  citySlug = "mumbai",
}: {
  title?: string;
  citySlug?: string;
}) {
  const city = getCity(citySlug);
  const areas = featuredLocalities(citySlug);
  if (!city || areas.length === 0) return null;

  return (
    <section className="border-t border-rule py-12 sm:py-14" aria-labelledby="core-areas-title">
      <Container>
        <h2 id="core-areas-title" className="text-2xl font-bold text-ink sm:text-3xl">
          {title}
        </h2>
        <p className="mt-3 max-w-2xl text-ink-soft">
          Our shop is in Mahim (West), so these areas get the quickest pickup. We also collect across {city.name}.
        </p>
        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4 lg:grid-cols-7">
          {areas.map((a) => (
            <li key={a.slug}>
              <Link href={pseoPaths.locality(citySlug, a.slug)} prefetch={false} className="al">
                <MapPin className="size-4 text-accent" aria-hidden="true" />
                Scrap pickup in {a.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={pseoPaths.city(citySlug)}
          prefetch={false}
          className="mt-6 inline-block font-semibold text-accent-strong hover:underline"
        >
          All areas we cover in {city.name}
        </Link>
      </Container>
    </section>
  );
}
