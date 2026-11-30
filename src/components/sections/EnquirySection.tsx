import { siteConfig } from "@/config/site";
import type { FormKind } from "@/types/catalog";
import type { BusinessType, PropertyType, ScrapCategory } from "@/schemas/lead.schema";
import { Container } from "@/components/shared/Container";
import { BulkScrapForm } from "@/components/forms/BulkScrapForm";
import { PropertyClearanceForm } from "@/components/forms/PropertyClearanceForm";
import { PhoneButton, WhatsAppButton } from "@/components/shared/ContactButtons";

/**
 * Quotation form with a short "what happens next" column. Anchored at #quote
 * so above-the-fold CTAs can jump straight to it.
 */
export function EnquirySection({
  form,
  title,
  intro,
  context,
  defaults,
}: {
  form: FormKind;
  title?: string;
  intro?: string;
  context?: string;
  defaults?: { businessType?: BusinessType; scrapCategory?: ScrapCategory; propertyType?: PropertyType };
}) {
  const heading = title ?? (form === "bulk" ? "Request a bulk scrap quotation" : "Request a clearance quotation");
  return (
    <section id="quote" className="scroll-mt-20 bg-white py-16 sm:py-22" aria-labelledby="quote-title">
      <Container className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <h2 id="quote-title" className="text-[1.75rem] font-bold leading-tight text-ink sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            {intro ??
              "Fill in what you know. The form prepares a WhatsApp message with your details, so you can send it in one tap and add photos in the same chat."}
          </p>
          <h3 className="mt-10 text-sm font-semibold uppercase tracking-[0.14em] text-forest">What happens next</h3>
          <ol className="mt-4 space-y-4 text-[0.97rem] text-ink-soft">
            <li className="border-l-2 border-accent pl-4">WhatsApp opens with your enquiry and a reference number.</li>
            <li className="border-l-2 border-accent pl-4">You press send and attach photos if you have them.</li>
            <li className="border-l-2 border-accent pl-4">We review the details and reply with questions or a quotation.</li>
          </ol>
          <div className="mt-10 border-t border-rule pt-6">
            <p className="text-[0.95rem] text-muted">Prefer to talk?</p>
            <p className="mt-1 font-display text-xl font-bold text-forest">{siteConfig.contact.phoneDisplay}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <PhoneButton placement="enquiry-aside" />
              <WhatsAppButton placement="enquiry-aside" variant="outline" topic={context} />
            </div>
          </div>
        </div>
        <div className="border-t-4 border-forest bg-paper p-5 sm:p-8">
          {form === "bulk" ? (
            <BulkScrapForm context={context} defaults={defaults} />
          ) : (
            <PropertyClearanceForm context={context} defaults={defaults} />
          )}
        </div>
      </Container>
    </section>
  );
}
