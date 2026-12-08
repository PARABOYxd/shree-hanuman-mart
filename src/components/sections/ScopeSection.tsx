import { Check } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

/** "What we remove, area by area": one card per part of the property. */
export function ScopeSection({
  title,
  intro,
  groups,
}: {
  title: string;
  intro?: string;
  groups: { area: string; items: string[] }[];
}) {
  return (
    <section className="border-t border-rule bg-paper-deep/40 py-16 sm:py-20" aria-labelledby="scope-title">
      <Container>
        <SectionHeading id="scope-title" title={title} intro={intro} />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g) => (
            <li key={g.area} className="rounded-sm border border-rule bg-paper p-6">
              <h3 className="font-display text-lg font-bold text-ink">{g.area}</h3>
              <ul className="mt-4 space-y-2.5">
                {g.items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[0.97rem] leading-relaxed text-ink-soft">
                    <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
