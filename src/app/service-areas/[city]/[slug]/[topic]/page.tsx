import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo/metadata";
import { getCity, getLocality, getLocalityTopic, getPublishedLocalityTopics, pseoPaths, resolveTopic } from "@/lib/pseo";
import { LocalityTopicDetail } from "@/components/sections/LocalityTopicDetail";

/** /service-areas/{city}/{locality}/{topic}, e.g. /service-areas/mumbai/dadar/shop-clearance */
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedLocalityTopics().map((e) => ({ city: e.citySlug, slug: e.localitySlug, topic: e.topicSlug }));
}

export async function generateMetadata({ params }: PageProps<"/service-areas/[city]/[slug]/[topic]">): Promise<Metadata> {
  const { city, slug, topic } = await params;
  const entry = getLocalityTopic(city, slug, topic);
  if (!entry) return {};
  return buildMetadata({
    title: entry.seoTitle,
    description: entry.seoDescription,
    path: pseoPaths.localityTopic(city, slug, topic),
    image: resolveTopic(topic)?.item.image,
    absoluteTitle: entry.seoTitle.length > 52,
  });
}

export default async function LocalityTopicPage({ params }: PageProps<"/service-areas/[city]/[slug]/[topic]">) {
  const { city: citySlug, slug, topic: topicSlug } = await params;
  const city = getCity(citySlug);
  const locality = getLocality(citySlug, slug);
  const entry = getLocalityTopic(citySlug, slug, topicSlug);
  const topic = resolveTopic(topicSlug);
  if (!city || !locality || !entry || !topic) notFound();
  return <LocalityTopicDetail city={city} locality={locality} entry={entry} topic={topic} />;
}
