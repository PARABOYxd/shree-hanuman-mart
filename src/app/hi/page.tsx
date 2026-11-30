import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { langMeta } from "@/data/lang-pages";
import { getLangPage, languagesForKey } from "@/lib/lang";
import { buildMetadata } from "@/lib/seo/metadata";
import { LangPageView } from "@/components/sections/LangPageView";

const LANG = "hi" as const;

export function generateMetadata(): Metadata {
  const page = getLangPage(LANG, "");
  if (!page) return {};
  return buildMetadata({
    title: page.title,
    description: page.description,
    path: "/hi",
    absoluteTitle: true,
    languages: languagesForKey(page.key),
    locale: langMeta[LANG].ogLocale,
  });
}

export default function LangHomePage() {
  const page = getLangPage(LANG, "");
  if (!page) notFound();
  return <LangPageView page={page} />;
}
