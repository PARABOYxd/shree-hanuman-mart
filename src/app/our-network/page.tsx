import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, ExternalLink, MapPin } from "lucide-react";
import { absoluteUrl, siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { resolveServices } from "@/lib/catalog";
import { NETWORK_PATH, getPublishedPartners, isNetworkPublished, partnerTypeLabels, partnersByType } from "@/lib/partners";
import { PageHero } from "@/components/sections/PageHero";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CoreAreaLinks } from "@/components/sections/CoreAreaLinks";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/shared/Container";
import { JsonLd } from "@/components/seo/JsonLd";

/**
 * Our network: real clients, recyclers, transporters (and associations, only
 * once a membership is real) we work with. Data lives in src/data/partners.ts;
 * the page exists only once MIN_PARTNERS entries are filled in.
 */
export function generateMetadata(): Metadata {
  if (!isNetworkPublished()) return { title: "Page not found", robots: { index: false } };
  return buildMetadata({
    title: "Our Network — Clients, Recyclers & Transporters",
    description: `The clients, recyclers and transporters ${siteConfig.name} works with across Mumbai's scrap trade, from our Mahim (West) shop since ${siteConfig.foundedYear}.`,
    path: NETWORK_PATH,
  });
}

function trustPoints(): string[] {
  const [freePickup, digitalScale, paidOnSpot] = siteConfig.pickupPromises;
  return [
    ...(siteConfig.foundedYear ? [`Serving Mumbai since ${siteConfig.foundedYear}, from our shop in Mahim (West)`] : []),
    digitalScale,
    freePickup,
    paidOnSpot,
  ].filter(Boolean);
}

function networkSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} — business network`,
    url: absoluteUrl(NETWORK_PATH),
    itemListElement: getPublishedPartners().map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Organization",
        name: p.name,
        description: p.description,
        ...(p.website ? { url: p.website } : {}),
        ...(p.location ? { address: { "@type": "PostalAddress", addressLocality: p.location } } : {}),
      },
    })),
  };
}

export default function OurNetworkPage() {
  if (!isNetworkPublished()) notFound();
  const groups = partnersByType();

  return (
    <>
      <JsonLd data={networkSchema()} />
      <PageHero
        title="Our network in Mumbai's scrap trade"
        intro={[
          `A scrap business runs on relationships. These are the clients whose sites we clear, the recyclers who take our sorted material and the transporters who move it — people ${siteConfig.name} works with regularly.`,
        ]}
        crumbs={[{ name: "Our network", path: NETWORK_PATH }]}
        quoteHref="/contact"
        quoteLabel="Contact us"
        topic="working with Shree Hanuman Mart"
      />

      <section className="border-b border-rule bg-paper-deep/60 py-12 sm:py-14" aria-labelledby="why-title">
        <Container>
          <h2 id="why-title" className="text-2xl font-bold text-ink sm:text-3xl">
            Why businesses work with us
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {trustPoints().map((t) => (
              <li key={t} className="flex gap-3 font-semibold text-ink">
                <Check className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {groups.map(([type, list]) => (
        <section key={type} className="py-12 sm:py-16" aria-labelledby={`network-${type}`}>
          <Container>
            <h2 id={`network-${type}`} className="text-2xl font-bold text-ink sm:text-3xl">
              {partnerTypeLabels[type].heading}
            </h2>
            <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => (
                <li key={p.name} className="border-t-2 border-forest pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">
                    {partnerTypeLabels[p.type].label}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-ink">{p.name}</h3>
                  {p.location && (
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                      <MapPin className="size-4 text-accent" aria-hidden="true" />
                      {p.location}
                    </p>
                  )}
                  <p className="mt-2 leading-relaxed text-ink-soft">{p.description}</p>
                  {p.website && (
                    <a
                      href={p.website}
                      target="_blank"
                      rel="noopener"
                      className="mt-3 inline-flex items-center gap-1.5 font-semibold text-accent-strong hover:underline"
                    >
                      Visit {p.name}
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ))}

      <RelatedLinks
        services={resolveServices([
          "industrial-scrap-buying",
          "office-scrap-clearance",
          "warehouse-clearance",
          "redevelopment-clearance",
        ])}
        materials={[]}
      />
      <CoreAreaLinks />
      <CTASection
        title="Want to become a partner?"
        body="Contractors, societies, recyclers and transporters who work in Mumbai's scrap trade can reach us on WhatsApp, by phone or through the contact page."
        quoteHref="/contact"
        quoteLabel="Contact us"
        topic="working together as a partner"
      />
    </>
  );
}
