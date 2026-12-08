import { CircleCheck } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { ButtonLink } from "@/components/shared/Button";
import { WhatsAppButton } from "@/components/shared/ContactButtons";

/** Block for whoever organises a large job (society secretary, builder), with a CTA to the pre-selected quote form. */
export function CommitteeCallout({
  title,
  points,
  ctaLabel,
  jobType,
  topic,
}: {
  title: string;
  points: string[];
  ctaLabel: string;
  jobType?: string;
  topic: string;
}) {
  const id = "committee-title";
  return (
    <section className="bg-forest py-14 text-paper sm:py-18" aria-labelledby={id}>
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <h2 id={id} className="text-[1.75rem] font-bold leading-tight sm:text-4xl">
            {title}
          </h2>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={jobType ? `?job=${jobType}#quote` : "#quote"} variant="primary" placement="committee">
              {ctaLabel}
            </ButtonLink>
            <WhatsAppButton variant="light" placement="committee" topic={topic} />
          </div>
        </div>
        <ul className="space-y-4">
          {points.map((p) => (
            <li key={p} className="flex gap-3 text-lg leading-relaxed text-paper/90">
              <CircleCheck className="mt-1 size-5 shrink-0 text-signal" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
