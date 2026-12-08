import { CircleCheck, CircleX } from "lucide-react";
import { Container } from "@/components/shared/Container";

/** "Before we come" checklist next to a plain list of what the job does not include. */
export function GoodToKnow({ prepare, excluded }: { prepare?: string[]; excluded?: string[] }) {
  if (!prepare?.length && !excluded?.length) return null;
  return (
    <section className="border-t border-rule py-16 sm:py-20" aria-label="Good to know before the job">
      <Container className="grid gap-12 md:grid-cols-2 md:gap-16">
        {prepare?.length ? (
          <div>
            <h2 className="text-2xl font-bold text-ink sm:text-[1.85rem]">Before our team comes</h2>
            <ul className="mt-6 space-y-3.5">
              {prepare.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-ink-soft">
                  <CircleCheck className="mt-1 size-4.5 shrink-0 text-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {excluded?.length ? (
          <div>
            <h2 className="text-2xl font-bold text-ink sm:text-[1.85rem]">What we do not do</h2>
            <ul className="mt-6 space-y-3.5">
              {excluded.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-ink-soft">
                  <CircleX className="mt-1 size-4.5 shrink-0 text-danger" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </Container>
    </section>
  );
}
