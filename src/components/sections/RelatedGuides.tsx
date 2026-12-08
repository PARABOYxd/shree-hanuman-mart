import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedPosts } from "@/lib/blog";
import { Container } from "@/components/shared/Container";

/** Blog guides that point back to any of the given services. */
export function RelatedGuides({ serviceSlugs, limit = 3 }: { serviceSlugs: string[]; limit?: number }) {
  const posts = getPublishedPosts()
    .filter((p) => p.relatedServices.some((s) => serviceSlugs.includes(s)))
    .slice(0, limit);
  if (posts.length === 0) return null;
  return (
    <section className="border-t border-rule py-14 sm:py-18" aria-labelledby="guides-title">
      <Container>
        <h2 id="guides-title" className="text-2xl font-bold text-ink sm:text-3xl">
          Guides before you start
        </h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/blog/${p.slug}`}
                prefetch={false}
                className="group flex h-full flex-col rounded-sm border border-rule bg-paper p-6 transition-colors hover:border-accent"
              >
                <span className="font-display text-lg font-bold leading-snug text-ink group-hover:text-accent-strong">{p.title}</span>
                <span className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-muted">{p.excerpt}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-strong">
                  Read the guide <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
