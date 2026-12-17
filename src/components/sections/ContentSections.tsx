import Link from "next/link";
import type { ContentSection } from "@/types/catalog";
import { isLiveHref } from "@/lib/rates";
import { Container } from "@/components/shared/Container";

/** Page-specific sections (heading, text, list, links) added to a generic page template. */
export function ContentSections({ sections }: { sections: ContentSection[] }) {
  if (sections.length === 0) return null;
  return (
    <section className="py-14 sm:py-18">
      <Container className="grid gap-12 md:grid-cols-2 md:gap-16">
        {sections.map((s) => {
          const links = s.links?.filter((l) => isLiveHref(l.href)) ?? [];
          return (
            <div key={s.heading}>
              <h2 className="text-2xl font-bold text-ink sm:text-[1.85rem]">{s.heading}</h2>
              {s.paragraphs?.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4 text-lg leading-relaxed text-ink-soft">
                  {p}
                </p>
              ))}
              {s.list && (
                <ul className="mt-5 space-y-2.5">
                  {s.list.map((item) => (
                    <li key={item} className="border-l-2 border-accent pl-4 leading-relaxed text-ink-soft">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {links.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                  {links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="font-semibold text-accent-strong underline">
                        {l.label} →
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </Container>
    </section>
  );
}
