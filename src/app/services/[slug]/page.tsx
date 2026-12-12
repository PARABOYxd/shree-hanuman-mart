import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedServices, getService } from "@/lib/catalog";
import { buildMetadata } from "@/lib/seo/metadata";
import { languagesForEnPath } from "@/lib/lang";
import { ServiceDetail } from "@/components/sections/ServiceDetail";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedServices().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: service.canonicalPath ?? `/services/${service.slug}`,
    image: service.image,
    languages: languagesForEnPath(`/services/${service.slug}`),
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const path = `/services/${service.slug}`;
  return (
    <ServiceDetail
      service={service}
      path={path}
      crumbs={[
        { name: "Services", path: "/services" },
        { name: service.name, path },
      ]}
    />
  );
}
