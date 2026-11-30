import type { Metadata } from "next";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { MaterialsSection } from "@/components/sections/MaterialsSection";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/shared/Container";

export const metadata: Metadata = buildMetadata({
  title: "Materials We Buy — Metal, Paper, Plastic, Machinery",
  description:
    "Iron, steel, copper, aluminium, brass and stainless steel scrap, paper and cardboard, plastic, electrical scrap, old machinery and office furniture. See what we buy.",
  path: "/materials",
  image: images.mixedScrapPile,
});

export default function MaterialsPage() {
  return (
    <>
      <PageHero
        title="Materials we buy"
        intro="We buy ferrous and non-ferrous metals, paper and cardboard, plastic, electrical scrap, machinery and furniture — as single-material lots or mixed loads."
        crumbs={[{ name: "Materials", path: "/materials" }]}
        quoteHref="/bulk-scrap#quote"
        quoteLabel="Get a bulk scrap quote"
      />
      <MaterialsSection title="Choose a material" intro="Each page explains common examples, what to share for a quotation and what affects the value." />
      <section className="border-t border-rule bg-white py-14 sm:py-18">
        <Container className="grid gap-8 md:grid-cols-3 md:gap-12">
          <div>
            <h2 className="text-xl font-bold text-ink">Why there are no rates here</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Scrap prices follow metal and paper markets and change frequently. Grade, condition and quantity also make a large
              difference, so a published rate would rarely match your lot.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Mixed loads are fine</h2>
            <p className="mt-3 leading-relaxed text-muted">
              List everything in one enquiry. Separating high-value metals such as copper and brass usually improves the overall
              value, and we can advise on what is worth sorting.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-ink">Regulated items</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Some items, such as e-waste and containers that held hazardous chemicals, are covered by separate rules. Tell us
              about them first and we will be clear about how they can be handled.
            </p>
          </div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
