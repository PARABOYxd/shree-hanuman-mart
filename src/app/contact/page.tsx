import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Globe, Mail, MapPin, Phone } from "lucide-react";
import { images } from "@/data/images";
import { hoursLines, mapsUrl, siteConfig, socialEntries, yearsInBusiness } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { whatsappIntro, whatsappUrl } from "@/lib/leads/message";
import { PageHero } from "@/components/sections/PageHero";
import { GeneralEnquiryForm } from "@/components/forms/GeneralEnquiryForm";
import { Container } from "@/components/shared/Container";
import { ButtonLink } from "@/components/shared/Button";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { FAQSection } from "@/components/sections/FAQSection";
import type { Faq } from "@/types/catalog";

export const metadata: Metadata = buildMetadata({
  title: "Contact Shree Hanuman Mart — Call or WhatsApp",
  description:
    "Call or WhatsApp Shree Hanuman Mart to sell bulk scrap or book a clearance. Send your enquiry with the material, quantity and pickup location.",
  path: "/contact",
});

const faqs: Faq[] = [
  {
    question: "What should I send for a quick quotation?",
    answer:
      "Photos of the material, a rough quantity (kilos, number of items or area in sq ft), the pickup location with PIN code, and the floor and lift access. With that we can usually quote over WhatsApp without a site visit.",
  },
  {
    question: "Can I visit the shop in Mahim?",
    answer: `Yes. The shop is on Mogal Lane, opposite United Industrial Estate, Mahim (West). It is open ${hoursLines().join(", ")}.`,
  },
  {
    question: "How soon can you collect?",
    answer:
      "Pickup from your home or workplace is free on order. The date is fixed with you when you book, usually within a day or two. Tell us about loading hours, lift use or vehicle limits and we plan around them.",
  },
  {
    question: "How am I paid?",
    answer: "Material is weighed on a digital scale in front of you and paid on the spot, in cash or by UPI.",
  },
];

export default function ContactPage() {
  const { contact, address, businessHours } = siteConfig;
  const socials = socialEntries();
  const mapQuery = address
    ? encodeURIComponent(`${address.streetAddress}, ${address.locality}, ${address.region} ${address.postalCode}`)
    : null;

  return (
    <>
      <PageHero
        title="Contact us"
        intro="The quickest way to reach us is WhatsApp or a phone call. For a quotation, the bulk scrap and clearance forms collect everything we need in one go."
        crumbs={[{ name: "Contact", path: "/contact" }]}
        showCtas={false}
      />
      <section className="py-14 sm:py-18">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <ul className="divide-y divide-rule border-y border-rule">
              <li className="flex gap-4 py-5">
                <Phone className="mt-1 size-5 shrink-0 text-forest" aria-hidden="true" />
                <div>
                  <p className="text-sm text-muted">Phone</p>
                  <a href={`tel:${contact.phone}`} data-placement="contact-page" className="font-display text-xl font-bold text-ink hover:text-accent-strong">
                    {contact.phoneDisplay}
                  </a>
                  {contact.altPhones.map((p) => (
                    <p key={p.phone} className="mt-1 text-[0.95rem] text-muted">
                      If this number is busy or not reachable, call{" "}
                      <a href={`tel:${p.phone}`} data-placement="contact-page-alt" className="font-semibold text-ink hover:text-accent-strong">
                        {p.display}
                      </a>
                    </p>
                  ))}
                </div>
              </li>
              <li className="flex gap-4 py-5">
                <WhatsAppIcon className="mt-1 size-5 shrink-0 text-forest" />
                <div>
                  <p className="text-sm text-muted">WhatsApp</p>
                  <a
                    href={whatsappUrl(whatsappIntro())}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-placement="contact-page"
                    className="font-display text-xl font-bold text-ink hover:text-accent-strong"
                  >
                    Message us
                  </a>
                </div>
              </li>
              {contact.email && (
                <li className="flex gap-4 py-5">
                  <Mail className="mt-1 size-5 shrink-0 text-forest" aria-hidden="true" />
                  <div>
                    <p className="text-sm text-muted">Email</p>
                    <a href={`mailto:${contact.email}`} className="font-semibold text-ink hover:text-accent-strong">
                      {contact.email}
                    </a>
                  </div>
                </li>
              )}
              {address && (
                <li className="flex gap-4 py-5">
                  <MapPin className="mt-1 size-5 shrink-0 text-forest" aria-hidden="true" />
                  <div>
                    <p className="text-sm text-muted">Shop address</p>
                    <address className="not-italic text-ink">
                      {siteConfig.shopName && <strong className="block">{siteConfig.shopName}</strong>}
                      {address.streetAddress}
                      <br />
                      {address.locality}, {address.region} {address.postalCode}
                    </address>
                    {siteConfig.foundedYear && (
                      <p className="mt-1 text-sm text-muted">
                        Since {siteConfig.foundedYear} · {yearsInBusiness()}+ years
                      </p>
                    )}
                    <a
                      href={mapsUrl() ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block font-semibold text-accent-strong underline"
                    >
                      Get directions
                    </a>
                  </div>
                </li>
              )}
              {businessHours && (
                <li className="flex gap-4 py-5">
                  <Clock className="mt-1 size-5 shrink-0 text-forest" aria-hidden="true" />
                  <div>
                    <p className="text-sm text-muted">Hours</p>
                    {hoursLines().map((line) => (
                      <p key={line} className="text-ink">
                        {line}
                      </p>
                    ))}
                  </div>
                </li>
              )}
              {socials.length > 0 && (
                <li className="flex gap-4 py-5">
                  <Globe className="mt-1 size-5 shrink-0 text-forest" aria-hidden="true" />
                  <div>
                    <p className="text-sm text-muted">Follow</p>
                    <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
                      {socials.map(({ key, label, url }) => (
                        <a
                          key={key}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer me"
                          data-placement="contact-page-social"
                          className="font-semibold text-ink underline hover:text-accent-strong"
                        >
                          {label}
                        </a>
                      ))}
                    </div>
                  </div>
                </li>
              )}
            </ul>

            <div className="mt-8">
              <h2 className="font-display text-lg font-bold text-ink">Service coverage</h2>
              <p className="mt-2 leading-relaxed text-ink-soft">
                {siteConfig.coverageSummary ??
                  "Share your pickup location and PIN code with your enquiry and we will confirm whether we can collect from your site."}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <ButtonLink href="/bulk-scrap#quote" variant="primary">
                Bulk scrap quotation
              </ButtonLink>
              <ButtonLink href="/services/property-clearance#quote" variant="outline">
                Clearance quotation
              </ButtonLink>
            </div>
          </div>

          <div className="border-t-4 border-forest bg-white p-5 sm:p-8">
            <h2 className="text-2xl font-bold text-ink">Send a general enquiry</h2>
            <p className="mt-2 mb-7 text-muted">For anything that is not a quotation request.</p>
            <GeneralEnquiryForm context="Contact page" />
          </div>
        </Container>
      </section>

      <section className="border-t border-rule bg-paper-deep/50 py-12 sm:py-16" aria-labelledby="visiting-cards-title">
        <Container>
          <h2 id="visiting-cards-title" className="text-2xl font-bold text-ink sm:text-3xl">
            Our visiting cards
          </h2>
          <p className="mt-2 text-muted">Save our contact numbers and Mahim (West) shop address for quick reference.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {[images.visitingCardEnglish, images.visitingCardHindi].map((card) => (
              <div key={card.src} className="overflow-hidden rounded-sm border border-rule bg-white p-2 shadow-xs">
                <Image
                  src={card.src}
                  alt={card.alt}
                  width={card.width}
                  height={card.height}
                  sizes="(min-width: 640px) 560px, 100vw"
                  className="h-auto w-full rounded-xs"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {mapQuery && (
        <section aria-label="Map">
          <iframe
            title={`Map showing ${siteConfig.name}`}
            src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
            className="h-[380px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>
      )}
      <FAQSection faqs={faqs} title="Before you get in touch" />
    </>
  );
}
