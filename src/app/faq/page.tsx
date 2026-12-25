import type { Metadata } from "next";
import { generalFaqs } from "@/data/faqs";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { FaqList } from "@/components/sections/FAQSection";
import { CTASection } from "@/components/sections/CTASection";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CoreAreaLinks } from "@/components/sections/CoreAreaLinks";
import { resolveMaterials, resolveServices } from "@/lib/catalog";
import { Container } from "@/components/shared/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo/schema";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions — Selling Scrap and Clearances",
  description:
    "Answers about selling bulk scrap, scrap rates, minimum quantities, clearance services, collection and how quotations work at Shree Hanuman Mart.",
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Frequently asked questions"
        intro="If your question is not answered here, message us on WhatsApp or call — we are happy to help before you commit to anything."
        crumbs={[{ name: "FAQ", path: "/faq" }]}
        quoteHref="/bulk-scrap#quote"
        quoteLabel="Get a bulk scrap quote"
      />
      <section className="py-14 sm:py-18">
        <Container className="space-y-14">
          {generalFaqs.map((g) => (
            <div key={g.group} className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">{g.group}</h2>
              <FaqList faqs={g.items} />
            </div>
          ))}
        </Container>
      </section>
      <JsonLd data={faqSchema(generalFaqs.flatMap((g) => g.items))} />
      <RelatedLinks
        services={resolveServices(["home-scrap-pickup", "office-scrap-clearance", "warehouse-clearance", "industrial-scrap-buying"])}
        materials={resolveMaterials(["copper-scrap", "iron-scrap", "paper-scrap", "ac-appliance-scrap"])}
      />
      <CoreAreaLinks />
      <CTASection />
    </>
  );
}
