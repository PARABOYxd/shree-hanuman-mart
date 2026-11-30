import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMaterial } from "@/lib/catalog";
import type { Material } from "@/types/catalog";
import { buildMetadata } from "@/lib/seo/metadata";
import { getCity, getPublishedCities, materialsInCity, pseoPaths } from "@/lib/pseo";
import { PageHero } from "@/components/sections/PageHero";
import { MaterialsSection } from "@/components/sections/MaterialsSection";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { CTASection } from "@/components/sections/CTASection";

/**
 * /scrap-buyers/[city] — buying-intent hub listing the materials with
 * verified local pages. Built only for cities with at least one such page,
 * so it never duplicates the general /service-areas/[city] page.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedCities()
    .filter((c) => materialsInCity(c.slug).length > 0)
    .map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/scrap-buyers/[city]">): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city || materialsInCity(slug).length === 0) return {};
  return buildMetadata({
    title: `Scrap Buyers in ${city.name} — Metal, Paper, Plastic and Machinery`,
    description: `Materials Shree Hanuman Mart buys in ${city.name}. Choose a material for local details and request a bulk quotation.`,
    path: pseoPaths.scrapBuyersCity(city.slug),
  });
}

export default async function ScrapBuyersCityPage({ params }: PageProps<"/scrap-buyers/[city]">) {
  const { city: slug } = await params;
  const city = getCity(slug);
  const entries = materialsInCity(slug);
  if (!city || entries.length === 0) notFound();

  const list = entries.map((e) => getMaterial(e.materialSlug)).filter((m): m is Material => Boolean(m));
  const path = pseoPaths.scrapBuyersCity(city.slug);

  return (
    <>
      <PageHero
        title={`Scrap buyers in ${city.name}`}
        intro={city.description}
        crumbs={[
          { name: "Service areas", path: "/service-areas" },
          { name: city.name, path: pseoPaths.city(city.slug) },
          { name: "Scrap buyers", path },
        ]}
        topic={`selling scrap in ${city.name}`}
      />
      <MaterialsSection
        title={`Materials we buy in ${city.name}`}
        intro="Select a material for local collection details."
        materials={list}
        hrefFor={(m) => pseoPaths.cityMaterial(city.slug, m.slug)}
      />
      <EnquirySection form="bulk" context={`Scrap buyers: ${city.name}`} />
      <CTASection topic={`selling scrap in ${city.name}`} quoteHref="#quote" quoteLabel="Fill in the quotation form" />
    </>
  );
}

