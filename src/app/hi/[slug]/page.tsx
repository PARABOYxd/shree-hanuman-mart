import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { langMeta } from "@/data/lang-pages";
import { getLangPage, langPagesFor, langPath, languagesForKey } from "@/lib/lang";
import { buildMetadata } from "@/lib/seo/metadata";
import { LangPageView } from "@/components/sections/LangPageView";

const LANG = "hi" as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return langPagesFor(LANG)
    .filter((p) => p.slug)
    .map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/hi/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = getLangPage(LANG, slug);
  if (!page) return {};
  return buildMetadata({
    title: page.title,
    description: page.description,
    path: langPath(page),
    absoluteTitle: true,
    languages: languagesForKey(page.key),
    locale: langMeta[LANG].ogLocale,
  });
}

export default async function LangSubPage({ params }: PageProps<"/hi/[slug]">) {
  const { slug } = await params;
  const page = getLangPage(LANG, slug);
  if (!page) notFound();
  return <LangPageView page={page} />;
}
