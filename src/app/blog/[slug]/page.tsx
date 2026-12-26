import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo/metadata";
import { articleSchema } from "@/lib/seo/schema";
import { formatPostDate, getPost, getPublishedPosts, headingId } from "@/lib/blog";
import { siteConfig } from "@/config/site";
import { getMaterial, resolveMaterials, resolveServices } from "@/lib/catalog";
import { fillRateTemplate, formatInr, getPublishedRatesForMaterial, isLiveHref, pickRateTitle } from "@/lib/rates";
import type { BlogBlock } from "@/types/blog";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CoreAreaLinks } from "@/components/sections/CoreAreaLinks";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/shared/Container";
import { ButtonLink } from "@/components/shared/Button";
import { WhatsAppButton } from "@/components/shared/ContactButtons";

export const dynamicParams = false;
/** Some posts carry today's rate in the title and first sentence. */
export const revalidate = 3600;

export function generateStaticParams() {
  return getPublishedPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title:
      (post.liveRate && pickRateTitle(post.liveRate.titles, post.liveRate.materialSlug, formatPostDate, 60)) ||
      post.metaTitle ||
      post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

function RateBlock({ text, materialSlug }: { text: string; materialSlug: string }) {
  const rates = getPublishedRatesForMaterial(materialSlug);
  const material = getMaterial(materialSlug);
  if (!rates || !material) return <p>{text}</p>;
  return (
    <>
      <p>{text}</p>
      <aside aria-label={`Indicative ${material.name} rate in Mumbai`} className="border-l-4 border-accent bg-white px-6 py-5">
        <p className="text-sm font-semibold uppercase tracking-[0.12em] text-forest">
          Indicative Mumbai rate · updated <time dateTime={rates.updatedAt}>{formatPostDate(rates.updatedAt)}</time>
        </p>
        <ul className="mt-3">
          {rates.items.map((r) => (
            <li key={r.grade}>
              {r.grade}:{" "}
              <strong className="tabular-nums">
                {r.min === r.max ? formatInr(r.min) : `${formatInr(r.min)}–${formatInr(r.max)}`} / {r.unit}
              </strong>
            </li>
          ))}
        </ul>
        <p className="mt-3">
          <Link href={`/scrap-rates/${materialSlug}`}>Today&apos;s {material.name.toLowerCase()} rate page</Link>
        </p>
      </aside>
    </>
  );
}

function Block({ block, topic }: { block: BlogBlock; topic: string }) {
  switch (block.type) {
    case "links": {
      const links = block.links.filter((l) => isLiveHref(l.href));
      return (
        <p>
          {block.text}
          {links.map((l, i) => (
            <Fragment key={l.href}>
              {i === 0 ? " " : " · "}
              <Link href={l.href}>{l.label}</Link>
            </Fragment>
          ))}
        </p>
      );
    }
    case "rate":
      return <RateBlock text={block.text} materialSlug={block.materialSlug} />;
    case "cta":
      return (
        <aside aria-label="Get a quotation" className="border border-rule bg-paper-deep/60 px-6 py-5">
          <p className="text-ink">{block.text}</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppButton placement="blog-inline" topic={topic} label="Send photos on WhatsApp" className="no-underline" />
            <ButtonLink href="/contact" variant="outline" placement="blog-inline" className="no-underline">
              Contact us
            </ButtonLink>
          </div>
        </aside>
      );
    case "h2":
      return (
        <h2 id={headingId(block.text)} className="scroll-mt-24">
          {block.text}
        </h2>
      );
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
      return (
        <ul>
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ol>
      );
    default:
      return <p>{block.text}</p>;
  }
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const path = `/blog/${post.slug}`;
  const rateLead = post.liveRate && fillRateTemplate(post.liveRate.lead, post.liveRate.materialSlug, formatPostDate);
  const toc = post.body.filter((b): b is Extract<BlogBlock, { type: "h2" }> => b.type === "h2").map((b) => b.text);

  return (
    <>
      <JsonLd data={articleSchema(post)} />
      <article>
        <header className="border-b border-rule bg-paper-deep/60">
          <Container className="max-w-4xl py-10 sm:py-14">
            <Breadcrumbs
              items={[
                { name: "Blog", path: "/blog" },
                { name: post.title, path },
              ]}
            />
            <h1 className="mt-5 text-[2rem] font-extrabold leading-[1.1] text-ink sm:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">{post.description}</p>
            <p className="mt-5 text-sm text-muted">
              By {siteConfig.name} team · Published <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
              {post.updatedAt && (
                <>
                  {" "}
                  · Updated <time dateTime={post.updatedAt}>{formatPostDate(post.updatedAt)}</time>
                </>
              )}
            </p>
          </Container>
        </header>
        <Container className="max-w-4xl py-10 sm:py-14">
          <Image
            src={post.image.src}
            alt={post.image.alt}
            width={post.image.width}
            height={post.image.height}
            preload
            sizes="(min-width: 896px) 832px, 100vw"
            className="aspect-[16/9] w-full rounded-sm bg-paper-deep object-cover"
          />
          {(post.takeaways?.length || toc.length > 2) && (
            <div className="mx-auto mt-10 grid max-w-[68ch] gap-6">
              {post.takeaways && post.takeaways.length > 0 && (
                <aside aria-labelledby="takeaways" className="border-l-4 border-forest bg-white px-6 py-5">
                  <h2 id="takeaways" className="font-display text-lg font-bold text-ink">
                    Key takeaways
                  </h2>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-ink-soft">
                    {post.takeaways.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </aside>
              )}
              {toc.length > 2 && (
                <nav aria-labelledby="toc" className="border border-rule px-6 py-5">
                  <h2 id="toc" className="text-sm font-semibold uppercase tracking-[0.14em] text-forest">
                    In this article
                  </h2>
                  <ol className="mt-3 list-decimal space-y-1.5 pl-5">
                    {toc.map((h) => (
                      <li key={h}>
                        <a href={`#${headingId(h)}`} className="text-accent-strong hover:underline">
                          {h}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}
            </div>
          )}
          <div className="prose-vm mx-auto mt-10 max-w-[68ch] text-[1.08rem]">
            {rateLead && <p className="font-semibold text-ink">{rateLead}</p>}
            {post.body.map((b, i) => (
              <Block key={i} block={b} topic={post.title} />
            ))}
          </div>
        </Container>
      </article>
      <RelatedLinks services={resolveServices(post.relatedServices)} materials={resolveMaterials(post.relatedMaterials)} />
      <CoreAreaLinks title="Free scrap pickup near you" />
      <CTASection />
    </>
  );
}
