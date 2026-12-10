import type { Metadata } from "next";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/seo/metadata";
import { resolveMaterials, resolveServices } from "@/lib/catalog";
import { PageHero } from "@/components/sections/PageHero";
import { TwoLists } from "@/components/sections/TwoLists";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "Bulk Scrap Quotation — Factories, Warehouses, Contractors",
  description:
    "Request a bulk scrap quotation for industrial, commercial and construction scrap. Share the material, quantity and pickup location and send it on WhatsApp.",
  path: "/bulk-scrap",
  image: images.scrapBaleLift,
  noindex: true,
});

const faqs = [
  {
    question: "What quantity should I enter if I am not sure?",
    answer: "A rough idea is enough — for example “200 kg”, “1 room” or “1 tempo”. Photos in the WhatsApp chat help us estimate the rest.",
  },
  {
    question: "Can one enquiry cover several materials?",
    answer: "Yes. Tap every type of scrap you have — you can choose as many as you like, or tap “Mixed / Other”.",
  },
  {
    question: "Can you set up regular pickups for our unit?",
    answer: "Yes. Mention your approximate monthly output and we can discuss a schedule. See commercial scrap collection for more.",
  },
  {
    question: "What happens after I submit the form?",
    answer: "WhatsApp opens with your enquiry and a reference number. Once you send it, we review the details and reply with questions or a quotation.",
  },
];

export default function BulkScrapPage() {
  return (
    <>
      <PageHero
        title="Bulk scrap enquiry"
        intro={[
          "For factories, industrial units, manufacturers, contractors, warehouses and commercial property owners with scrap to sell by the tonne or truckload.",
          "Tell us the material, approximate quantity and pickup location. We review it and come back with a quotation for the whole lot.",
        ]}
        crumbs={[{ name: "Bulk scrap enquiry", path: "/bulk-scrap" }]}
        image={images.scrapBaleLift}
        quoteLabel="Start the quotation form"
        topic="selling bulk scrap"
      />
      <EnquirySection form="bulk" context="Bulk scrap landing page" title="Bulk scrap quotation" />
      <TwoLists
        left={{
          title: "Who this is for",
          items: [
            "Factory owners and plant managers with accumulated scrap",
            "Manufacturing units with regular process scrap",
            "Civil, interior and demolition contractors",
            "Warehouses and distributors with damaged stock or racking",
            "Commercial property owners clearing premises",
          ],
        }}
        right={{
          title: "Information that speeds up a quotation",
          items: [
            "Material type and grade, if known",
            "Approximate weight, number of items or truckloads",
            "Whether materials are segregated or mixed",
            "Loading access, gate timings and any vehicle restrictions",
            "Photos of the material and the loading area",
          ],
        }}
      />
      <ProcessSection tone="light" />
      <TrustSection />
      <FAQSection faqs={faqs} title="About bulk enquiries" />
      <RelatedLinks
        services={resolveServices(["industrial-scrap-buying", "factory-scrap-clearance", "commercial-scrap-collection", "old-machinery-buying"])}
        materials={resolveMaterials(["iron-scrap", "steel-scrap", "copper-scrap", "aluminium-scrap"])}
      />
      <CTASection quoteHref="#quote" quoteLabel="Back to the quotation form" topic="selling bulk scrap" />
    </>
  );
}
