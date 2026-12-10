import type { Metadata } from "next";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/seo/metadata";
import { resolveServices } from "@/lib/catalog";
import { PageHero } from "@/components/sections/PageHero";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CTASection } from "@/components/sections/CTASection";
import { TwoLists } from "@/components/sections/TwoLists";

export const metadata: Metadata = buildMetadata({
  title: "Property Clearance in Mumbai — Flats, Offices, Godowns",
  description:
    "Request a clearance quotation for a room, flat, house, office, shop, godown, warehouse, factory or commercial building. Send details and photos on WhatsApp.",
  path: "/property-clearance",
  image: images.clearedWarehouse,
  noindex: true,
});

const steps = [
  { title: "Describe the property", body: "Type, location, approximate size and what needs to go." },
  { title: "Share photos", body: "Photos of each room or area, plus the entrance, stairs or loading point." },
  { title: "Quotation", body: "One quotation covering the clearance and the recyclable material we buy." },
  { title: "Clearance day", body: "The space is cleared on the agreed date and handed back to you." },
];

const faqs = [
  {
    question: "Do you clear everything, or only scrap?",
    answer: "Choose what you need in the form: a complete clearance, selected items, or scrap material only. Items with no recyclable value are discussed and included in the quotation where we can take them.",
  },
  {
    question: "What if the property is on an upper floor without a lift?",
    answer: "Mention the floor and access in the details box. It affects labour and time, so we plan for it in the quotation.",
  },
  {
    question: "Can you work to a handover deadline?",
    answer: "Yes — enter your preferred date and mention the deadline. The earlier we know, the easier it is to schedule.",
  },
];

export default function PropertyClearancePage() {
  return (
    <>
      <PageHero
        title="Complete property clearance enquiry"
        intro={[
          "Rooms, flats, houses, offices, shops, godowns, warehouses, factories and commercial buildings — tell us what needs to be cleared and we will quote for the job.",
        ]}
        crumbs={[{ name: "Property clearance enquiry", path: "/property-clearance" }]}
        image={images.clearedWarehouse}
        quoteLabel="Start the clearance form"
        topic="a property clearance"
      />
      <EnquirySection form="property" context="Property clearance landing page" title="Clearance quotation" />
      <TwoLists
        left={{
          title: "Typical situations",
          items: [
            "Selling or renting out a flat or house",
            "Clearing an inherited or long-vacant property",
            "Office shift, downsizing or refit",
            "Shop closure or renovation",
            "Warehouse or godown handover",
            "Factory relocation or line closure",
          ],
        }}
        right={{
          title: "Helpful details to include",
          items: [
            "Floor level, lift and stair access",
            "Parking and loading point for a vehicle",
            "Building, society or market rules on timings",
            "Items you want to keep or that need special handling",
            "Your handover deadline",
          ],
        }}
      />
      <ProcessSection steps={steps} title="How a clearance works" tone="light" />
      <FAQSection faqs={faqs} title="About clearance enquiries" />
      <RelatedLinks
        services={resolveServices([
          "room-clearance",
          "property-clearance",
          "office-scrap-clearance",
          "shop-clearance",
          "godown-clearance",
          "warehouse-clearance",
          "factory-scrap-clearance",
        ])}
        materials={[]}
      />
      <CTASection quoteHref="#quote" quoteLabel="Back to the clearance form" topic="a property clearance" />
    </>
  );
}
