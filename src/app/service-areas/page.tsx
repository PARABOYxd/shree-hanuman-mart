import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { getPublishedCities, pseoPaths } from "@/lib/pseo";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/shared/Container";
import { WhatsAppButton } from "@/components/shared/ContactButtons";
import { FAQSection } from "@/components/sections/FAQSection";
import type { Faq } from "@/types/catalog";

const cities = getPublishedCities();

const faqs: Faq[] = [
  {
    question: "Which area do you cover most often?",
    answer:
      "Lower Parel to Khar Road is our core area, close to the shop in Mahim (West): Prabhadevi, Dadar, Matunga, Mahim, Bandra and Khar.",
  },
  {
    question: "Is there a minimum load outside the core area?",
    answer: `Yes. Across the rest of Mumbai, and in Thane, Navi Mumbai and Bhiwandi, we collect loads worth ${siteConfig.minLoadOutsideCore} or more. Not sure your lot qualifies? Send photos and we will tell you.`,
  },
  {
    question: "How soon can you reach my site?",
    answer:
      "The pickup date is fixed with you when you book, usually within a day or two. Pickup is free on order, and material is weighed on a digital scale in front of you and paid on the spot, in cash or by UPI.",
  },
  {
    question: "My area is not listed. Can you still collect?",
    answer: "Often, yes. Send your PIN code and a few photos on WhatsApp and we will confirm before you share anything else.",
  },
];

export const metadata: Metadata = buildMetadata({
  title: "Service Areas — Where We Collect Scrap",
  description: `Locations where ${siteConfig.name} collects bulk scrap and carries out clearances. Check whether we cover your pickup location.`,
  path: "/service-areas",
  // An empty listing has no search value; index it once real areas are published.
  noindex: cities.length === 0,
});

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        title="Service areas"
        intro={
          siteConfig.coverageSummary ??
          "Collection depends on the location and size of the lot. Share your pickup location and PIN code and we will confirm whether we can collect from your site."
        }
        crumbs={[{ name: "Service areas", path: "/service-areas" }]}
        quoteHref="/bulk-scrap#quote"
        quoteLabel="Get a bulk scrap quote"
      />
      <section className="py-14 sm:py-18">
        <Container>
          {cities.length > 0 ? (
            <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {cities.map((c) => (
                <li key={c.slug} className="border-t border-rule pt-5">
                  <Link href={pseoPaths.city(c.slug)} className="group">
                    <span className="flex items-center gap-2 font-display text-xl font-bold text-ink group-hover:text-accent-strong">
                      <MapPin className="size-5 text-forest" aria-hidden="true" />
                      {c.name}
                    </span>
                    <span className="mt-2 block text-muted">{c.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="max-w-2xl border-l-4 border-forest bg-white px-6 py-7">
              <h2 className="font-display text-xl font-bold text-ink">Check coverage for your location</h2>
              <p className="mt-2 leading-relaxed text-ink-soft">
                Send us your pickup location and PIN code on WhatsApp. We will confirm whether we can collect, usually before you
                need to share anything else.
              </p>
              <WhatsAppButton placement="service-areas" topic="whether you collect from my area (PIN code: ______)" label="Check my area" className="mt-5" />
            </div>
          )}
        </Container>
      </section>
      <FAQSection faqs={faqs} title="Coverage: common questions" />
      <CTASection />
    </>
  );
}
