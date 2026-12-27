import Link from "next/link";
import { siteConfig } from "@/config/site";
import type { FormKind } from "@/types/catalog";
import type { BusinessType, JobType, ScrapCategory } from "@/schemas/lead.schema";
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
  defaults?: { businessType?: BusinessType; scrapCategory?: ScrapCategory; jobType?: JobType };
}) {
  const heading = title ?? (form === "bulk" ? "Request a bulk scrap quotation" : "Request a clearance quotation");
  return (
    <section id="quote" className="scroll-mt-20 bg-white py-12 sm:py-22" aria-labelledby="quote-title">
      {/* Mobile order: heading → form → extra info. Desktop: info column left, form right. */}
      <Container className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10">
        <div className="lg:col-start-1 lg:row-start-1">
          <h2 id="quote-title" tabIndex={-1} className="text-[1.75rem] font-bold leading-tight text-ink focus:outline-none sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-muted">
            {intro ?? "Takes under a minute. WhatsApp opens with your details filled in — just press Send."}
          </p>
          {context === "Homepage" && (
            <div className="mt-4 rounded-sm border border-rule bg-paper p-3.5 text-sm">
              <span className="font-semibold text-ink">Ordering Domal windows or invisible grills?</span>{" "}
              <Link href="/windows#quote" className="font-semibold text-accent-strong underline">
                Use our Window Quote Form →
              </Link>
            </div>
          )}
        </div>
        <div className="border-t-4 border-forest bg-paper p-5 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          {form === "bulk" ? (
            <BulkScrapForm context={context} defaults={defaults} />
          ) : (
            <PropertyClearanceForm context={context} defaults={defaults} />
          )}
        </div>
        <div className="lg:col-start-1 lg:row-start-2">
          <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-forest">What happens next</h3>
          <ol className="mt-4 space-y-4 text-[0.97rem] text-ink-soft">
            <li className="border-l-2 border-accent pl-4">WhatsApp opens with your enquiry and a reference number.</li>
            <li className="border-l-2 border-accent pl-4">
              In WhatsApp, tap the paperclip to attach photos if you have them, then press Send. Photos are not uploaded on
              this website.
            </li>
            <li className="border-l-2 border-accent pl-4">We reply on the same chat with questions or a price.</li>
          </ol>
          <div className="mt-8 border-t border-rule pt-6">
            <p className="text-[0.95rem] text-muted">Prefer to talk?</p>
            <p className="mt-1 font-display text-xl font-bold text-forest">{siteConfig.contact.phoneDisplay}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <PhoneButton placement="enquiry-aside" />
              <WhatsAppButton placement="enquiry-aside" variant="outline" topic={context} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
