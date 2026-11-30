import { absoluteUrl, getSiteUrl, mapsUrl, siteConfig } from "@/config/site";
import type { BlogPost } from "@/types/blog";
import type { Material, Service } from "@/types/catalog";
import type { City } from "@/types/location";

/**
 * JSON-LD builders. Only facts present in the central configuration are
 * emitted. No ratings, reviews or unverified attributes are ever added.
 */

type JsonLd = Record<string, unknown>;

const orgId = () => `${getSiteUrl()}/#organization`;

export function organizationSchema(): JsonLd {
  const sameAs = Object.values(siteConfig.socialLinks).filter(Boolean);
  const base: JsonLd = {
    "@context": "https://schema.org",
    // RecyclingCenter is a schema.org LocalBusiness subtype; used once a real address exists.
    "@type": siteConfig.address ? "RecyclingCenter" : "Organization",
    "@id": orgId(),
    name: siteConfig.name,
    ...(siteConfig.legalName ? { legalName: siteConfig.legalName } : {}),
    ...(siteConfig.shopName ? { alternateName: siteConfig.shopName } : {}),
    ...(siteConfig.foundedYear ? { foundingDate: String(siteConfig.foundedYear) } : {}),
    url: getSiteUrl(),
    logo: absoluteUrl("/logo.png"),
    description: siteConfig.description,
    telephone: siteConfig.contact.phone,
    ...(siteConfig.primaryCity ? { areaServed: { "@type": "City", name: siteConfig.primaryCity } } : {}),
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.contact.phone,
        contactType: "sales",
        availableLanguage: ["en", "hi", "mr"],
      },
    ],
    ...(sameAs.length ? { sameAs } : {}),
  };

  // LocalBusiness fields are only emitted once a real address is configured.
  if (siteConfig.address) {
    base.address = {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    };
    base.image = absoluteUrl("/logo.png");
    base.hasMap = mapsUrl();
  }
  return base;
}

export function websiteSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${getSiteUrl()}/#website`,
    name: siteConfig.name,
    url: getSiteUrl(),
    publisher: { "@id": orgId() },
    inLanguage: "en-IN",
  };
}

export function serviceSchema(
  item: Pick<Service, "name" | "metaDescription"> | Pick<Material, "name" | "metaDescription">,
  path: string,
  areaServed?: City[],
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: item.name,
    description: item.metaDescription,
    url: absoluteUrl(path),
    provider: { "@id": orgId() },
    ...(areaServed?.length
      ? { areaServed: areaServed.map((c) => ({ "@type": "City", name: c.name, containedInPlace: { "@type": "State", name: c.state } })) }
      : {}),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function articleSchema(post: BlogPost): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: [absoluteUrl(post.image.src)],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: { "@type": "Organization", name: siteConfig.name, url: getSiteUrl() },
    publisher: { "@id": orgId() },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
    inLanguage: "en-IN",
  };
}

/** Serialise safely for a <script type="application/ld+json"> tag. */
export function serializeJsonLd(data: JsonLd | JsonLd[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
