import type { Step } from "@/types/catalog";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cx } from "@/lib/utils/cx";

export const defaultSteps: Step[] = [
  {
    title: "Tell us what you have",
    body: "Material or items, approximate quantity, pickup location and PIN code. Use a quotation form or WhatsApp.",
  },
  {
    title: "Share photos",
    body: "Photos of the material or premises let us understand grade, volume and access without delay.",
  },
  {
    title: "Receive a quotation",
    body: "We review the details, ask any follow-up questions and send a quotation for your lot or clearance.",
  },
  {
    title: "Collection and settlement",
    body: "Once you accept, we agree a date, collect from your site and settle on the terms in the quotation.",
  },
];

export function ProcessSection({
  steps = defaultSteps,
  title = "How it works",
  intro,
  tone = "dark",
}: {
  steps?: Step[];
  title?: string;
  intro?: string;
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <section className={cx("py-16 sm:py-22", light ? "bg-forest text-paper" : "")} aria-labelledby="process-title">
      <Container>
        <SectionHeading id="process-title" title={title} intro={intro} tone={light ? "light" : "dark"} />
        <ol className={cx("mt-12 grid gap-10 sm:grid-cols-2", steps.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
          {steps.map((s, i) => (
            <li key={s.title} className={cx("border-t-2 pt-5", light ? "border-signal" : "border-forest")}>
              <span className={cx("font-display text-sm font-bold tabular-nums", light ? "text-signal" : "text-accent-strong")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className={cx("mt-2 text-xl font-bold", light ? "text-paper" : "text-ink")}>{s.title}</h3>
              <p className={cx("mt-2 leading-relaxed", light ? "text-paper/75" : "text-muted")}>{s.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
