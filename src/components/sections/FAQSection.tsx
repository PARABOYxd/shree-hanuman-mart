import { Plus } from "lucide-react";
import type { Faq } from "@/types/catalog";
import { Container } from "@/components/shared/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo/schema";
import { SectionHeading } from "@/components/shared/SectionHeading";

/** Native <details> accordion: accessible, no JavaScript, answers stay in the HTML. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="border-b border-rule">
      {faqs.map((f) => (
        <details key={f.question} className="group border-t border-rule">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 font-display text-[1.07rem] font-bold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
            {f.question}
            <Plus className="mt-0.5 size-5 shrink-0 text-forest transition-transform group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="-mt-1 max-w-3xl pb-6 leading-relaxed text-ink-soft">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function FAQSection({
  faqs,
  title = "Frequently asked questions",
  intro,
}: {
  faqs: Faq[];
  title?: string;
  intro?: string;
}) {
  if (faqs.length === 0) return null;
  return (
    <section className="py-16 sm:py-22" aria-labelledby="faq-title">
      <Container className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <SectionHeading id="faq-title" title={title} intro={intro} />
        <FaqList faqs={faqs} />
      </Container>
      <JsonLd data={faqSchema(faqs)} />
    </section>
  );
}
