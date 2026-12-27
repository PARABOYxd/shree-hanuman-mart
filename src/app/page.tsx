import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { images } from "@/data/images";
import { homepageFaqs } from "@/data/faqs";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { languagesForEnPath } from "@/lib/lang";
import { Container } from "@/components/shared/Container";
import { HeroSection } from "@/components/sections/HeroSection";
import { QuickAnswer } from "@/components/sections/QuickAnswer";
import { businessSummary } from "@/lib/seo/llms";
import { ServiceGroupCards } from "@/components/sections/ServiceGroupCards";
import { RatesStrip } from "@/components/sections/RatesStrip";
import { MaterialsSection } from "@/components/sections/MaterialsSection";
import { FeatureSplit, type Feature } from "@/components/sections/FeatureSplit";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { getGoogleReviews } from "@/lib/google-reviews";
import { FAQSection } from "@/components/sections/FAQSection";
import { ServiceAreaSection } from "@/components/sections/ServiceAreaSection";
import { CTASection } from "@/components/sections/CTASection";

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: `Bulk Scrap Dealer, Buyer & Clearance in Mumbai | ${siteConfig.name}`,
  absoluteTitle: true,
  description:
    "Mumbai scrap dealer & bulk scrap buyer since 1998, Mahim (W). Sell metal, raddi, cardboard, e-waste & machinery, clear offices/godowns, or order Domal sliding windows & invisible grills.",
  path: "/",
  image: images.scrapYardGrab,
  languages: languagesForEnPath("/"),
});

const clearanceFeatures: Feature[] = [
  {
    id: "industrial",
    title: "Industrial and commercial clearance",
    body: "Retired machines, process scrap, old racking and years of maintenance waste turned back into floor space and value. Quoted as one job, planned around your production.",
    points: ["Disused machinery and equipment", "Offcuts, turnings and rejects", "Electrical panels, motors and cable", "One-time lots or regular pickups"],
    image: images.factoryInterior,
    link: { label: "Factory scrap clearance", href: "/services/factory-scrap-clearance" },
  },
  {
    id: "warehouse",
    title: "Warehouse and godown clearance",
    body: "Dead stock, damaged goods, cartons, pallets and racking cleared from bays and storerooms — partly or completely, including ahead of a lease handover.",
    points: ["Pallet racking and shelving", "Cartons, film and packaging", "Old or unsellable stock", "Planned around dock and lease dates"],
    image: images.godownStock,
    link: { label: "Warehouse clearance", href: "/services/warehouse-clearance" },
  },
  {
    id: "office",
    title: "Office and shop clearance",
    body: "Workstations, almirahs, electricals, files, counters and display fixtures removed during moves, closures and refits, within building and market rules.",
    points: ["Furniture and steel storage", "Aluminium partitions and frames", "Counters, racks and signage", "Goods-lift and loading-time planning"],
    image: images.officeWorkstations,
    link: { label: "Office scrap clearance", href: "/services/office-scrap-clearance" },
  },
  {
    id: "property",
    title: "Room and complete property clearance",
    body: "A single storeroom or an entire flat, house or building emptied before a sale, a new tenancy or redevelopment, with the recyclable material bought in the process.",
    points: ["Storerooms, terraces and garages", "Flats, houses and buildings", "Appliances, furniture and fittings", "Clearance to your deadline"],
    image: images.packedRoom,
    link: { label: "Property clearance", href: "/services/property-clearance" },
  },
];

export default async function HomePage() {
  const googleReviews = await getGoogleReviews();

  return (
    <>
      <HeroSection />
      <section className="border-t border-paper/15 bg-forest text-paper" aria-labelledby="home-windows-title">
        <Container className="flex flex-col gap-6 py-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal">Domal · Sliding · Invisible Grills · Exchange</p>
            <h2 id="home-windows-title" className="mt-2 font-display text-2xl font-bold sm:text-3xl">
              New Domal windows, second-hand stock &amp; invisible grills
            </h2>
            <p className="mt-2 leading-relaxed text-paper/80">
              Ordering new 2-track or 3-track Domal windows with mosquito net shutter, buying ready second-hand windows, or fitting
              invisible grills for balconies? We supply and fit with our own team, remove old frames &amp; MS box grills, and adjust the scrap credit in your bill.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 self-start sm:flex-row lg:self-center">
            <Link
              href="/windows"
              className="inline-flex items-center gap-2 rounded-sm bg-signal px-5 py-3 text-sm font-bold text-ink transition-colors hover:bg-paper"
            >
              Explore windows &amp; invisible grills <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/windows#invisible-grill"
              className="inline-flex items-center gap-2 rounded-sm border border-paper/30 px-5 py-3 text-sm font-bold text-paper transition-colors hover:border-paper"
            >
              Invisible grill installation in Mumbai <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
      <RatesStrip />
      <QuickAnswer question={`Who is ${siteConfig.name}?`} answer={businessSummary()} />
      <ServiceGroupCards />
      <MaterialsSection limit={8} className="border-t border-rule" />
      <FeatureSplit features={clearanceFeatures} title="Clearance services" />
      <ProcessSection tone="light" intro="A straightforward process from first message to collection." />
      <TrustSection />
      <EnquirySection form="property" context="Homepage" title="Get a quote for your job" />
      <ReviewsSection reviews={googleReviews.reviews} rating={googleReviews.rating} total={googleReviews.total} />
      <FAQSection faqs={homepageFaqs} intro="Short answers to what most people ask before selling scrap or booking a clearance." />
      <ServiceAreaSection />
      <CTASection />
    </>
  );
}
