import { Clock, MapPin } from "lucide-react";
import { addressLine, directionsUrl, hoursLines, mapsEmbedUrl, siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container";

/**
 * Shop address, opening hours, directions and a lazy-loaded map, for the city
 * where the shop is. Renders nothing until an address is configured.
 */
export function ShopVisit() {
  const address = addressLine();
  const embed = mapsEmbedUrl();
  const directions = directionsUrl();
  if (!address || !embed) return null;
  const hours = hoursLines();

  return (
    <section className="border-b border-rule bg-white py-10 sm:py-12" aria-labelledby="shop-visit-title">
      <Container className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:gap-12">
        <div>
          <h2 id="shop-visit-title" className="text-2xl font-bold text-ink sm:text-3xl">
            Visit our shop in Mahim{siteConfig.foundedYear ? `, since ${siteConfig.foundedYear}` : ""}
          </h2>
          <p className="mt-4 flex gap-3 text-ink-soft">
            <MapPin className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
            <address className="not-italic">
              <span className="font-semibold text-ink">{siteConfig.name}</span>
              <br />
              {address}
            </address>
          </p>
          {hours.length > 0 && (
            <div className="mt-4 flex gap-3 text-ink-soft">
              <Clock className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
              <ul>
                {hours.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          )}
          {directions && (
            <a
              href={directions}
              target="_blank"
              rel="noopener noreferrer"
              data-placement="city-directions"
              className="mt-6 inline-block rounded-sm bg-forest px-5 py-3 font-semibold text-paper hover:bg-ink"
            >
              Get directions
            </a>
          )}
        </div>
        <iframe
          src={embed}
          title={`Map: ${siteConfig.name}, Mahim (West), Mumbai`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-[4/3] w-full rounded-sm border border-rule bg-paper-deep"
        />
      </Container>
    </section>
  );
}
