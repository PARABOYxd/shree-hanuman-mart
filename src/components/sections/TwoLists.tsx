import { Check } from "lucide-react";
import { Container } from "@/components/shared/Container";

type List = { title: string; items: string[] };

/** Two side-by-side lists, e.g. "Who this is for" / "What we take". */
export function TwoLists({ left, right, note }: { left: List; right: List; note?: string }) {
  return (
    <section className="py-16 sm:py-20">
      <Container className="grid gap-12 md:grid-cols-2 md:gap-16">
        {[left, right].map((list) => (
          <div key={list.title}>
            <h2 className="text-2xl font-bold text-ink sm:text-[1.85rem]">{list.title}</h2>
            <ul className="mt-6 space-y-3.5">
              {list.items.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-ink-soft">
                  <Check className="mt-1 size-4.5 shrink-0 text-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
        {note && <p className="text-[0.95rem] text-muted md:col-span-2">{note}</p>}
      </Container>
    </section>
  );
}
