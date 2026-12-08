import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/metadata";
import { formatPostDate, getPublishedPosts } from "@/lib/blog";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/shared/Container";

export const metadata: Metadata = buildMetadata({
  title: "Guides on Selling Scrap and Clearing Premises",
  description:
    "Practical guides for businesses and property owners: selling industrial scrap in bulk, preparing for warehouse clearance, segregating metal scrap and more.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const posts = getPublishedPosts();
  return (
    <>
      <PageHero
        title="Guides"
        intro="Practical, plain-language guidance on selling scrap and clearing premises — written for the people who actually do it."
        crumbs={[{ name: "Blog", path: "/blog" }]}
        showCtas={false}
      />
      <section className="py-14 sm:py-18">
        <Container>
          <ul className="grid gap-x-10 gap-y-14 md:grid-cols-2">
            {posts.map((p) => (
              <li key={p.slug}>
                <article>
                  <Link href={`/blog/${p.slug}`} className="group block">
                    <Image
                      src={p.image.src}
                      alt={p.image.alt}
                      width={p.image.width}
                      height={p.image.height}
                      sizes="(min-width: 768px) 600px, 100vw"
                      className="aspect-[16/9] w-full rounded-sm bg-paper-deep object-cover"
                    />
                    <p className="mt-5 text-sm text-muted">
                      <time dateTime={p.publishedAt}>{formatPostDate(p.publishedAt)}</time>
                    </p>
                    <h2 className="mt-2 text-2xl font-bold leading-snug text-ink group-hover:text-accent-strong">{p.title}</h2>
                    <p className="mt-3 leading-relaxed text-muted">{p.excerpt}</p>
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
