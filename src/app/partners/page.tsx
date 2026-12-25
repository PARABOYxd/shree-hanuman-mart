import type { Metadata } from "next";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/seo/metadata";
import { resolveMaterials, resolveServices } from "@/lib/catalog";
import { PageHero } from "@/components/sections/PageHero";
import { TwoLists } from "@/components/sections/TwoLists";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { NetworkLink } from "@/components/sections/NetworkLink";
import { TrustSection } from "@/components/sections/TrustSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = buildMetadata({
  title: "B2B Scrap Partners — Contractors, Societies & Facilities",
  description:
    "Direct bulk scrap buying and site clearance for Mumbai interior contractors, housing societies, facility managers and industrial units.",
  path: "/partners",
  image: images.officeWorkstations,
});

const partnerSteps = [
  { title: "Share site details", body: "Send location, work type (refit, redevelopment or factory lot) and rough timeline on WhatsApp." },
  { title: "Site inspection", body: "We inspect mixed lots, machinery, cabling and fixtures on site when needed before quoting." },
  { title: "Planned clearance", body: "Vehicle, labour and loading are scheduled around society, mall or building lift timings." },
  { title: "Digital scale & spot payment", body: "Sorted metal, cable, AC, wood and paper weighed cleanly with cash or UPI payment on handover." },
];

const faqs = [
  {
    question: "Can interior contractors book one buyer for all site scrap?",
    answer:
      "Yes. During an office, showroom or hotel refit you get old AC units, copper cabling, aluminium partitions, false-ceiling frames, workstations and cardboard together. We quote and clear the mixed lot in one planned pickup.",
  },
  {
    question: "How do housing society redevelopment clearances work?",
    answer:
      "We coordinate with the managing committee, society secretary or builder team for old window removal, grills, gates, plumbing scrap, water tanks and common-area dismantling — scheduled cleanly before handover.",
  },
  {
    question: "Do you handle regular monthly scrap pickups for offices and units?",
    answer:
      "Yes. Facility teams, warehouses and industrial units across Mumbai, Thane, Navi Mumbai and Bhiwandi can set up scheduled collections or annual scrap contracts.",
  },
  {
    question: "Which areas can your team inspect quickly?",
    answer:
      "Our shop is in Mahim West, so Lower Parel, Dadar, Prabhadevi, Worli, BKC, Bandra and Khar are our fastest core belt, alongside regular teams across the rest of Mumbai, Thane, Navi Mumbai and Bhiwandi.",
  },
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        title="B2B scrap & site clearance partners"
        intro={[
          "Built for interior contractors, architects, housing society committees, facility managers and warehouse teams who need one reliable buyer for repeat bulk loads.",
          "Share site location, timings and photos — we quote clearly and clear the lot around your handover schedule.",
        ]}
        crumbs={[{ name: "B2B partners", path: "/partners" }]}
        image={images.officeWorkstations}
        quoteLabel="Request a partner quote"
        topic="a B2B scrap or clearance partnership"
      />
      <EnquirySection
        form="property"
        context="B2B partners page"
        title="Book a site visit or bulk quote"
        intro="Select the job type (office, godown, redevelopment or dismantling) and send it directly to our Mahim desk on WhatsApp."
        defaults={{ jobType: "office" }}
      />
      <TwoLists
        left={{
          title: "Who we work with regularly",
          items: [
            "Commercial interior contractors & turnkey fit-out firms",
            "Architects & project managers handling office/hotel refits",
            "Housing society secretaries & redevelopment committees",
            "IT parks, corporate admin & facility management teams",
            "Factories, godowns & logistics units in MIDC, Thane & Bhiwandi",
          ],
        }}
        right={{
          title: "What you can offload in one call",
          items: [
            "Copper cables, armoured wire, panels & old AC units",
            "Aluminium sliding windows, partitions, grills & MS frames",
            "Office workstations, chairs, metal racking & wooden fixtures",
            "Industrial motors, old machinery, SS & iron scrap",
            "Bulk cartons, packaging paper, drums & e-waste lots",
          ],
        }}
      />
      <ProcessSection steps={partnerSteps} title="How partner pickups work" tone="light" />
      <TrustSection />
      <NetworkLink />
      <FAQSection faqs={faqs} title="Partner & contractor FAQs" />
      <RelatedLinks
        services={resolveServices([
          "office-dismantling",
          "redevelopment-clearance",
          "annual-scrap-contract",
          "society-scrap-drive",
        ])}
        materials={resolveMaterials(["copper-scrap", "cable-wire-scrap", "aluminium-scrap", "ac-appliance-scrap"])}
      />
      <CTASection quoteHref="#quote" quoteLabel="Back to the partner quote form" topic="a B2B scrap or clearance partnership" />
    </>
  );
}
