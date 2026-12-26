import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMaterial, getPublishedMaterials } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo/metadata";
import { formatPostDate } from "@/lib/blog";
import { pickRateTitle } from "@/lib/rates";
import { languagesForEnPath } from "@/lib/lang";
import { MaterialDetail } from "@/components/sections/MaterialDetail";

export const dynamicParams = false;
/** Titles and tables carry today's rate; refresh so a stale rate drops out. */
export const revalidate = 3600;

/** Google shows about 60 characters of a title. */
const MAX_TITLE = 60;

export function generateStaticParams() {
  return getPublishedMaterials().map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/materials/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const material = getMaterial(slug);
  if (!material) return {};
  return buildMetadata({
    title:
      (material.liveRate && pickRateTitle(material.liveRate.titles, material.slug, formatPostDate, MAX_TITLE)) ||
      material.metaTitle,
    description: material.metaDescription,
    path: `/materials/${material.slug}`,
    image: material.image,
    languages: languagesForEnPath(`/materials/${material.slug}`),
  });
}

export default async function MaterialPage({ params }: PageProps<"/materials/[slug]">) {
  const { slug } = await params;
  const material = getMaterial(slug);
  if (!material) notFound();
  const path = `/materials/${material.slug}`;
  return (
    <MaterialDetail
      material={material}
      path={path}
      crumbs={[
        { name: "Materials", path: "/materials" },
        { name: material.name, path },
      ]}
    />
  );
}
