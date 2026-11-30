import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMaterial } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo/metadata";
import { getCity, getLocationMaterial, getPublishedLocationMaterials, pseoPaths } from "@/lib/pseo";
import { MaterialDetail } from "@/components/sections/MaterialDetail";

/** /scrap-buyers/[city]/[material] — canonical city × material page. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedLocationMaterials().map((e) => ({ city: e.citySlug, material: e.materialSlug }));
}

export async function generateMetadata({ params }: PageProps<"/scrap-buyers/[city]/[material]">): Promise<Metadata> {
  const { city, material } = await params;
  const entry = getLocationMaterial(city, material);
  if (!entry) return {};
  return buildMetadata({
    title: entry.seoTitle,
    description: entry.seoDescription,
    path: pseoPaths.cityMaterial(city, material),
    image: getMaterial(material)?.image,
  });
}

export default async function CityMaterialPage({ params }: PageProps<"/scrap-buyers/[city]/[material]">) {
  const { city: citySlug, material: materialSlug } = await params;
  const entry = getLocationMaterial(citySlug, materialSlug);
  const city = getCity(citySlug);
  const material = getMaterial(materialSlug);
  if (!entry || !city || !material) notFound();

  const path = pseoPaths.cityMaterial(city.slug, material.slug);
  return (
    <MaterialDetail
      material={material}
      city={city}
      path={path}
      title={`${material.name} buyers in ${city.name}`}
      intro={entry.uniqueContent}
      extraFaqs={entry.faqs}
      crumbs={[
        { name: "Service areas", path: "/service-areas" },
        { name: city.name, path: pseoPaths.city(city.slug) },
        { name: `${material.name} buyers`, path },
      ]}
    />
  );
}
