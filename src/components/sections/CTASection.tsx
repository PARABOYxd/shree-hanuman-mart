import { Container } from "@/components/shared/Container";
import { ButtonLink } from "@/components/shared/Button";
import { PhoneButton, WhatsAppButton } from "@/components/shared/ContactButtons";
import { PickupTimingNote } from "@/components/shared/PickupTimingNote";
import { siteConfig } from "@/config/site";

export function CTASection({
  title = "Have scrap to sell or a space to clear?",
  body = "Send the details and photos on WhatsApp, or call us. We will come back with a quotation.",
  quoteHref = "/bulk-scrap#quote",
  quoteLabel = "Get a bulk scrap quote",
  topic,
  placement = "final-cta",
}: {
  title?: string;
  body?: string;
  quoteHref?: string;
  quoteLabel?: string;
  topic?: string;
  placement?: string;
}) {
  return (
    <section className="bg-forest-deep text-paper" aria-labelledby={`${placement}-title`}>
      <Container className="grid gap-8 py-14 sm:py-18 lg:grid-cols-[1.5fr_1fr] lg:items-center">
        <div>
          <h2 id={`${placement}-title`} className="text-[1.75rem] font-bold leading-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-paper/75">{body}</p>
          <p className="mt-5 font-display text-2xl font-bold tracking-wide text-signal">
            <a href={`tel:${siteConfig.contact.phone}`} data-placement={placement} className="hover:underline">
              {siteConfig.contact.phoneDisplay}
            </a>
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <ButtonLink href={quoteHref} variant="primary" size="lg" placement={placement}>
            {quoteLabel}
          </ButtonLink>
          <WhatsAppButton variant="light" placement={placement} topic={topic} size="lg" />
          <PhoneButton variant="outlineLight" placement={placement} size="lg" />
          <PickupTimingNote onDark className="mt-1 sm:text-center" />
        </div>
      </Container>
    </section>
  );
}
