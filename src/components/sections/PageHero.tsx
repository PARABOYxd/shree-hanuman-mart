import Image from "next/image";
import { Check } from "lucide-react";
import type { ImageRef } from "@/types/catalog";
import type { Crumb } from "@/lib/seo/schema";
import { Container } from "@/components/shared/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ButtonLink } from "@/components/shared/Button";
import { PhoneButton, WhatsAppButton } from "@/components/shared/ContactButtons";
import { PickupTimingNote } from "@/components/shared/PickupTimingNote";

/** Inner-page hero: breadcrumbs, H1, intro and an above-the-fold CTA. */
export function PageHero({
  title,
  intro,
  crumbs,
  image,
  quoteHref = "#quote",
  quoteLabel = "Get a quotation",
  topic,
  showCtas = true,
  highlights,
}: {
  title: string;
  intro: string[] | string;
  crumbs: Crumb[];
  image?: ImageRef;
  quoteHref?: string;
  quoteLabel?: string;
  /** Prefilled WhatsApp topic. */
  topic?: string;
  showCtas?: boolean;
  /** Short facts shown as chips under the intro. */
  highlights?: string[];
}) {
  const paragraphs = Array.isArray(intro) ? intro : [intro];
  return (
    <section className="border-b border-rule bg-paper-deep/60">
      <Container className={image ? "grid gap-10 py-10 sm:py-14 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14" : "py-10 sm:py-14"}>
        <div>
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-5 text-[2.1rem] font-extrabold leading-[1.08] text-ink sm:text-5xl">{title}</h1>
          <div className="mt-5 max-w-2xl space-y-4 text-lg leading-relaxed text-ink-soft">
            {paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
          {highlights?.length ? (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="At a glance">
              {highlights.map((h) => (
                <li
                  key={h}
                  className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-paper px-3.5 py-1.5 text-sm font-semibold text-forest"
                >
                  <Check className="size-3.5 text-accent" aria-hidden="true" />
                  {h}
                </li>
              ))}
            </ul>
          ) : null}
          {showCtas && (
            <>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href={quoteHref} variant="primary" size="lg" placement="page-hero">
                  {quoteLabel}
                </ButtonLink>
                <WhatsAppButton placement="page-hero" topic={topic} size="lg" />
                <PhoneButton placement="page-hero" size="lg" />
              </div>
              <PickupTimingNote className="mt-4" />
            </>
          )}
        </div>
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            preload
            fetchPriority="high"
            sizes="(min-width: 1280px) 560px, (min-width: 1024px) 44vw, 100vw"
            className="aspect-[4/3] w-full rounded-sm bg-paper-deep object-cover"
          />
        )}
      </Container>
    </section>
  );
}
