import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMaterial, getPublishedMaterials } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo/metadata";
import { languagesForEnPath } from "@/lib/lang";
import { MaterialDetail } from "@/components/sections/MaterialDetail";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedMaterials().map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/materials/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const material = getMaterial(slug);
  if (!material) return {};
  return buildMetadata({
    title: material.metaTitle,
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
