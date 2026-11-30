import type { Metadata } from "next";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/seo/metadata";
import { servicesByGroup } from "@/lib/catalog";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceRow } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/shared/Container";

export const metadata: Metadata = buildMetadata({
  title: "Scrap Buying and Clearance Services",
  description:
    "Bulk and industrial scrap buying, old machinery buying, scheduled commercial collection, and clearance of factories, warehouses, godowns, offices, shops and homes.",
  path: "/services",
  image: images.scrapBaleLift,
});

export default function ServicesPage() {
  const groups = [
    {
      id: "buying",
      heading: "Scrap buying",
      body: "For businesses and owners with scrap to sell: one-time lots, regular output, or machines that no longer earn their space.",
      items: servicesByGroup("buying"),
    },
    {
      id: "clearance",
      heading: "Clearance",
      body: "For premises that need emptying. We buy the recyclable material and plan the removal of the rest of the contents as one job.",
      items: servicesByGroup("clearance"),
    },
  ];
  return (
    <>
      <PageHero
        title="Scrap buying and clearance services"
        intro="Whether you have a lot of scrap to sell or an entire space to clear, start with the service closest to your situation. Every enquiry is quoted individually."
        crumbs={[{ name: "Services", path: "/services" }]}
        quoteHref="/bulk-scrap#quote"
        quoteLabel="Get a bulk scrap quote"
      />
      {groups.map((g) => (
        <section key={g.id} id={g.id} className="py-14 sm:py-18" aria-labelledby={`${g.id}-title`}>
          <Container className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
              <h2 id={`${g.id}-title`} className="text-[1.75rem] font-bold text-ink sm:text-4xl">
                {g.heading}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{g.body}</p>
            </div>
            <ul className="border-b border-rule">
              {g.items.map((s) => (
                <ServiceRow key={s.slug} service={s} />
              ))}
            </ul>
          </Container>
        </section>
      ))}
      <ProcessSection tone="light" />
      <CTASection />
    </>
  );
}
