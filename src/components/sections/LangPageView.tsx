import Link from "next/link";
import { IBM_Plex_Sans_Devanagari } from "next/font/google";
import { Check, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { langMeta, type LangPage } from "@/data/lang-pages";
import { counterpart, langPagesFor, langPath } from "@/lib/lang";
import { isLiveHref } from "@/lib/rates";
import { whatsappUrl } from "@/lib/leads/message";
import { featuredLocalities, localitiesInCity, pseoPaths } from "@/lib/pseo";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { FaqList } from "./FAQSection";

const devanagari = IBM_Plex_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-deva",
});

/** Devanagari glyphs fall back to Plex Devanagari; Latin text keeps the site fonts. */
const fontVars = {
  "--font-display": "var(--font-heading), var(--font-deva), sans-serif",
  fontFamily: "var(--font-body), var(--font-deva), sans-serif",
} as React.CSSProperties;

/** Hindi / Marathi landing page. Content is in `lang`; the shared chrome stays English. */
export function LangPageView({ page }: { page: LangPage }) {
  const meta = langMeta[page.lang];
  const ui = meta.ui;
  const path = langPath(page);
  const other = counterpart(page);
  const siblings = langPagesFor(page.lang).filter((p) => p.slug !== page.slug);
  const wa = whatsappUrl(`${ui.waHello} ${page.waTopic}`);
  const core = featuredLocalities("mumbai");
  const others = localitiesInCity("mumbai").filter((l) => !l.featured);

  const crumbs = page.slug
    ? [
        { name: meta.name, path: `/${page.lang}` },
        { name: page.h1, path },
      ]
    : [{ name: meta.name, path }];

  return (
    <div lang={meta.htmlLang} className={devanagari.variable} style={fontVars}>
      <section className="border-b border-rule bg-paper-deep/60">
        <Container className="py-10 sm:py-14">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-5 max-w-4xl text-[2rem] font-extrabold leading-[1.15] text-ink sm:text-5xl">{page.h1}</h1>
          <div className="mt-5 max-w-3xl space-y-4 text-lg leading-relaxed text-ink-soft">
            {page.intro.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={wa} variant="primary" size="lg" external placement={`lang-${page.lang}`}>
              <WhatsAppIcon />
              {ui.whatsapp}
            </ButtonLink>
            <ButtonLink href={`tel:${siteConfig.contact.phone}`} variant="secondary" size="lg" placement={`lang-${page.lang}`}>
              <Phone className="size-4.5" aria-hidden="true" />
              {ui.call}: {siteConfig.contact.phoneDisplay}
            </ButtonLink>
            <ButtonLink href="/bulk-scrap#quote" variant="outline" size="lg">
              {ui.quote}
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-18">
        <Container className="grid gap-12 md:grid-cols-2 md:gap-16">
          {page.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="text-2xl font-bold text-ink sm:text-[1.85rem]">{s.heading}</h2>
              {s.paragraphs?.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4 text-lg leading-relaxed text-ink-soft">
                  {p}
                </p>
              ))}
              {s.list && (
                <ul className="mt-5 space-y-3">
                  {s.list.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed text-ink-soft">
                      <Check className="mt-1 size-4.5 shrink-0 text-accent" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {s.links && s.links.some((l) => isLiveHref(l.href)) && (
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {s.links
                    .filter((l) => isLiveHref(l.href))
                    .map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="font-semibold text-accent-strong underline">
                          {l.label} →
                        </Link>
                      </li>
                    ))}
                </ul>
              )}
            </div>
          ))}
        </Container>
      </section>

      <section className="border-y border-rule bg-white py-14 sm:py-18" aria-labelledby="lang-areas">
        <Container>
          <h2 id="lang-areas" className="text-2xl font-bold text-ink sm:text-3xl">
            {ui.areas}
          </h2>
          <h3 className="mt-6 text-sm font-semibold uppercase tracking-[0.12em] text-forest">{ui.core}</h3>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {core.map((l) => (
              <li key={l.slug}>
                <Link href={pseoPaths.locality("mumbai", l.slug)} className="font-display text-lg font-bold text-ink hover:text-accent-strong">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-7 text-sm font-semibold uppercase tracking-[0.12em] text-forest">{ui.also}</h3>
          {/* The full area list is on the language home page only, so topic pages are not dominated by the same list. */}
          {page.slug ? (
            <p className="mt-3">
              <Link href={pseoPaths.city("mumbai")} className="font-semibold text-accent-strong underline">
                {ui.also} →
              </Link>
            </p>
          ) : (
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem]">
            {others.map((l) => (
              <li key={l.slug}>
                <Link
                  href={pseoPaths.locality("mumbai", l.slug)}
                  prefetch={false}
                  className="text-ink-soft hover:text-accent-strong hover:underline"
                >
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
          )}
        </Container>
      </section>

      <section className="py-14 sm:py-18" aria-labelledby="lang-faq">
        <Container className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2 id="lang-faq" className="text-2xl font-bold text-ink sm:text-3xl">
            {ui.faq}
          </h2>
          <FaqList faqs={page.faqs} />
        </Container>
      </section>

      <section className="border-t border-rule py-12">
        <Container>
          <h2 className="text-xl font-bold text-ink">{ui.more}</h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {siblings.map((p) => (
              <li key={p.slug || "home"}>
                <Link href={langPath(p)} className="font-semibold text-accent-strong hover:underline">
                  {p.h1}
                </Link>
              </li>
            ))}
            {other && (
              <li>
                <Link href={langPath(other)} hrefLang={langMeta[other.lang].htmlLang} className="font-semibold text-accent-strong hover:underline">
                  {ui.otherLang}
                </Link>
              </li>
            )}
            {page.enPath && (
              <li>
                <Link href={page.enPath} hrefLang="en-IN" className="font-semibold text-accent-strong hover:underline">
                  {ui.english}
                </Link>
              </li>
            )}
          </ul>
        </Container>
      </section>

      <section className="bg-forest-deep text-paper">
        <Container className="grid gap-6 py-14 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <h2 className="text-[1.75rem] font-bold leading-tight sm:text-4xl">{ui.ctaTitle}</h2>
            <p className="mt-3 text-lg text-paper/75">{ui.ctaBody}</p>
          </div>
          <div className="flex flex-col gap-3">
            <ButtonLink href={wa} variant="primary" size="lg" external placement={`lang-${page.lang}-cta`}>
              <WhatsAppIcon />
              {ui.whatsapp}
            </ButtonLink>
            <ButtonLink href={`tel:${siteConfig.contact.phone}`} variant="outlineLight" size="lg" placement={`lang-${page.lang}-cta`}>
              {ui.call}: {siteConfig.contact.phoneDisplay}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </div>
  );
}
