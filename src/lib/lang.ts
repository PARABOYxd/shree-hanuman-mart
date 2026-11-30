import { langMeta, langPages, type Lang, type LangPage } from "@/data/lang-pages";

export const langPath = (p: Pick<LangPage, "lang" | "slug">) => `/${p.lang}${p.slug ? `/${p.slug}` : ""}`;

export function getLangPage(lang: Lang, slug: string): LangPage | undefined {
  return langPages.find((p) => p.lang === lang && p.slug === slug);
}

export function langPagesFor(lang: Lang): LangPage[] {
  return langPages.filter((p) => p.lang === lang);
}

/** The same page in the other language, if it exists. */
export function counterpart(page: LangPage): LangPage | undefined {
  return langPages.find((p) => p.key === page.key && p.lang !== page.lang);
}

/**
 * Reciprocal hreflang map for a translation group (same `key`), including the
 * English equivalent when one is defined.
 */
export function languagesForKey(key: string): Record<string, string> {
  const group = langPages.filter((p) => p.key === key);
  const map: Record<string, string> = {};
  const en = group.find((p) => p.enPath)?.enPath;
  if (en) map["en-IN"] = en;
  for (const p of group) map[langMeta[p.lang].htmlLang] = langPath(p);
  if (en) map["x-default"] = en;
  return map;
}

/** hreflang map for an English page that has Hindi/Marathi equivalents. */
export function languagesForEnPath(enPath: string): Record<string, string> | undefined {
  const page = langPages.find((p) => p.enPath === enPath);
  return page ? languagesForKey(page.key) : undefined;
}
