import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getService } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo/metadata";
import {
  getCity,
  getLocality,
  getLocationMaterial,
  getLocationService,
  getPublishedLocalities,
  getPublishedLocationMaterials,
  getPublishedLocationServices,
  pseoPaths,
} from "@/lib/pseo";
import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { LocalityDetail } from "@/components/sections/LocalityDetail";

/**
 * One dynamic segment, three kinds of page (slugs never clash — enforced by
 * the locality publishing gate):
 *   /service-areas/{city}/{locality}  neighbourhood page, e.g. /service-areas/mumbai/bandra
 *   /service-areas/{city}/{service}   verified city × service page
 *   /service-areas/{city}/{material}  308 → canonical /scrap-buyers/{city}/{material}
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...getPublishedLocalities().map((e) => ({ city: e.citySlug, slug: e.slug })),
    ...getPublishedLocationServices().map((e) => ({ city: e.citySlug, slug: e.serviceSlug })),
    ...getPublishedLocationMaterials().map((e) => ({ city: e.citySlug, slug: e.materialSlug })),
  ];
}

export async function generateMetadata({ params }: PageProps<"/service-areas/[city]/[slug]">): Promise<Metadata> {
  const { city, slug } = await params;
  const locality = getLocality(city, slug);
  if (locality) {
    return buildMetadata({
      title: locality.seoTitle,
      description: locality.seoDescription,
      path: pseoPaths.locality(city, slug),
      absoluteTitle: locality.seoTitle.length > 52,
    });
  }
  const entry = getLocationService(city, slug);
  if (!entry) return {};
  return buildMetadata({
    title: entry.seoTitle,
    description: entry.seoDescription,
    path: pseoPaths.cityService(city, slug),
    image: getService(slug)?.image,
  });
}

export default async function CityAreaOrServicePage({ params }: PageProps<"/service-areas/[city]/[slug]">) {
  const { city: citySlug, slug } = await params;
  const city = getCity(citySlug);
  if (!city) notFound();

  const locality = getLocality(citySlug, slug);
  if (locality) return <LocalityDetail city={city} locality={locality} />;

  if (getLocationMaterial(citySlug, slug)) permanentRedirect(pseoPaths.cityMaterial(citySlug, slug));

  const entry = getLocationService(citySlug, slug);
  const service = getService(slug);
  if (!entry || !service) notFound();

  const path = pseoPaths.cityService(city.slug, service.slug);
  return (
    <ServiceDetail
      service={service}
      city={city}
      path={path}
      title={`${service.name} in ${city.name}`}
      intro={entry.uniqueDescription}
      localDetails={
        entry.localDetails.length ? { heading: `${service.name} in ${city.name}: local details`, paragraphs: entry.localDetails } : undefined
      }
      extraFaqs={entry.faqs}
      crumbs={[
        { name: "Service areas", path: "/service-areas" },
        { name: city.name, path: pseoPaths.city(city.slug) },
        { name: service.name, path },
      ]}
    />
  );
}
