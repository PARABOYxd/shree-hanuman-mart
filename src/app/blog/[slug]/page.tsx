import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo/metadata";
import { articleSchema } from "@/lib/seo/schema";
import { formatPostDate, getPost, getPublishedPosts, headingId } from "@/lib/blog";
import { siteConfig } from "@/config/site";
import { resolveMaterials, resolveServices } from "@/lib/catalog";
import type { BlogBlock } from "@/types/blog";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/shared/Container";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.metaTitle ?? post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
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
            {post.body.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </div>
        </Container>
      </article>
      <RelatedLinks services={resolveServices(post.relatedServices)} materials={resolveMaterials(post.relatedMaterials)} />
      <CTASection />
    </>
  );
}
