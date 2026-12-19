import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { images } from "@/data/images";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { serviceHref, servicesByGroup } from "@/lib/catalog";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { SettlementSection } from "@/components/sections/SettlementSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { GoodToKnow } from "@/components/sections/GoodToKnow";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FAQSection } from "@/components/sections/FAQSection";
import { RelatedGuides } from "@/components/sections/RelatedGuides";
import { CTASection } from "@/components/sections/CTASection";
import { WhatsAppButton } from "@/components/shared/ContactButtons";

const path = "/dismantling";

export const metadata: Metadata = buildMetadata({
  title: "Dismantling Services in Mumbai — Hotel, Office, Flat",
  description:
    "Dismantling contractor in Mumbai for hotels, offices, flats, bungalows and old windows. Our own labour, no civil work, scrap bought or set against labour.",
  path,
  image: images.mumbaiHotelRoom,
});

const steps = [
  { title: "Photos or a video", body: "Send photos or a walk-through video on WhatsApp, with the area and the date the place must be empty." },
  { title: "What stays, what goes", body: "Tell us what you are keeping. For a large property we may visit first to plan the labour and access." },
  { title: "Settle before work", body: "We pay for the scrap, charge only for labour, or adjust one against the other, agreed before we start." },
  { title: "Dismantling day", body: "Our own team takes everything apart, carries it down and weighs the metal in front of you." },
];

const faqs = [
  {
    question: "What is the difference between dismantling and demolition?",
    answer:
      "Dismantling takes out everything fitted inside a property: furniture, ACs, kitchens, false ceilings, partitions, wiring, doors, windows and grills. Demolition breaks the structure itself: walls, floors and slabs. We do dismantling only. Walls, tiles and debris are for a civil contractor.",
  },
  {
    question: "Do you buy the scrap from a dismantling job?",
    answer:
      "Yes. Iron, steel, copper, aluminium, brass, ACs, appliances and reusable furniture all have value. Depending on how much there is, we pay you for it, or set it against the labour, so you pay less or nothing.",
  },
  {
    question: "Do you use your own labour?",
    answer:
      "Yes. The dismantling, loading and carrying down are done by our own team, not subcontracted. Tell us the floor, the lift and the working hours your building allows, and we send enough people.",
  },
  {
    question: "Do you also remove the junk that has no value?",
    answer:
      "Yes. The whole place is cleared, not just the valuable items: old cartons, broken furniture, raddi and everything left behind. It is counted in the settlement.",
  },
  {
    question: "Which areas do you cover?",
    answer: `All of Mumbai, plus Thane, Navi Mumbai and Bhiwandi. Our shop is in Mahim (West). Between Lower Parel and Khar Road no job is too small; further away, we take jobs with loads worth ${siteConfig.minLoadOutsideCore} or more.`,
  },
  {
    question: "How soon can you start?",
    answer:
      "It depends on the size of the job and our team's schedule at the time. Send the details as soon as you know your handover date. The earlier we know, the easier it is to plan.",
  },
];

export default function DismantlingPage() {
  const items = servicesByGroup("dismantling");
  return (
    <>
      <PageHero
        title="Dismantling services in Mumbai"
        intro={[
          "When a hotel closes, an office lease ends, a flat is renovated or a bungalow is rebuilt, everything fitted inside has to come out first: furniture, ACs, kitchens, false ceilings, partitions, wiring, doors, aluminium sliding / Domal windows, and MS box grills.",
          "Our own labour takes it all apart, removes the junk and keeps the metal and appliances aside, so their value can settle the job. Upgrading windows too? We supply new Domal and second-hand aluminium windows with old-frame exchange. We stop at the structure; we do not do civil work.",
        ]}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: "Dismantling", path },
        ]}
        image={images.mumbaiHotelRoom}
        quoteLabel="Get a dismantling quote"
        topic="dismantling"
        highlights={["Own labour", "Scrap value set against the job", "No civil work"]}
      />

      <section className="py-16 sm:py-20" aria-labelledby="types-title">
        <Container>
          <SectionHeading
            id="types-title"
            title="What we dismantle"
            intro="Pick the one closest to your job. Each page lists exactly what we take apart and what to arrange before we come."
          />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((s) => (
              <li key={s.slug}>
                <Link
                  href={serviceHref(s)}
                  className="group flex h-full flex-col overflow-hidden rounded-sm border border-rule bg-paper transition-colors hover:border-accent"
                >
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    width={s.image.width}
                    height={s.image.height}
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[3/2] w-full bg-paper-deep object-cover"
                  />
                  <span className="flex flex-1 flex-col p-6">
                    <span className="font-display text-xl font-bold text-ink group-hover:text-accent-strong">{s.name}</span>
                    <span className="mt-2 flex-1 leading-relaxed text-muted">{s.summary}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-strong">
                      See what we remove <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
            <li className="flex flex-col justify-center rounded-sm bg-forest p-8 text-paper">
              <span className="font-display text-xl font-bold">Something else to take apart?</span>
              <span className="mt-2 leading-relaxed text-paper/80">
                Shops, showrooms, godowns and factory interiors too. Send a few photos and the area.
              </span>
              <WhatsAppButton placement="dismantling-grid" topic="dismantling" variant="primary" className="mt-6 self-start" />
            </li>
          </ul>
        </Container>
      </section>

      <SettlementSection />
      <ProcessSection steps={steps} title="How a dismantling job works" tone="light" />
      <GoodToKnow
        prepare={[
          "Know your handover date and the condition the place must be left in",
          "Close gas lines and get the power isolated where fittings are coming out",
          "Check the building's working hours and lift or loading rules",
          "Move out or tag everything you are keeping",
        ]}
        excluded={[
          "Breaking walls, floors, tiles or platforms",
          "Debris (malba) removal after civil work",
          "Demolition of the structure",
          "Fitting a new interior",
        ]}
      />
      <EnquirySection form="property" context="Dismantling" title="Dismantling quotation" />
      <FAQSection faqs={faqs} title="Dismantling: common questions" />
      <RelatedGuides serviceSlugs={items.map((s) => s.slug)} />
      <CTASection
        title="Have a place to strip out?"
        quoteHref="#quote"
        quoteLabel="Fill in the quotation form"
        topic="dismantling"
      />
    </>
  );
}
