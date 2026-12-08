import { ArrowLeftRight, HandCoins, Wrench } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

const options = [
  {
    icon: HandCoins,
    title: "We pay you",
    body: "When the metal, ACs, appliances and reusable items are worth more than the work, we pay you for the scrap.",
  },
  {
    icon: Wrench,
    title: "Labour charge only",
    body: "When there is little of value, such as mostly particle board, glass and junk, you pay only for the dismantling and removal.",
  },
  {
    icon: ArrowLeftRight,
    title: "Adjust one against the other",
    body: "Most jobs are in between. The scrap value is set against the labour, and only the difference is paid, either way.",
  },
];

/** The three ways a dismantling job is settled (owner-confirmed). */
export function SettlementSection({ title = "Three ways to settle the job" }: { title?: string }) {
  return (
    <section className="py-16 sm:py-20" aria-labelledby="settle-title">
      <Container>
        <SectionHeading
          id="settle-title"
          title={title}
          intro="Every dismantling job leaves some material with value and some without. Once we have seen the photos, we tell you which option fits, and it is agreed before any work starts."
        />
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {options.map((o, i) => (
            <li key={o.title} className="rounded-sm border-t-4 border-accent bg-paper-deep/50 p-6">
              <div className="flex items-center gap-3">
                <o.icon className="size-6 text-accent" aria-hidden="true" />
                <span className="text-sm font-semibold text-muted">Option {i + 1}</span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-ink">{o.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft">{o.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
