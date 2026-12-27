import type { Metadata } from "next";
import Image from "next/image";
import { images } from "@/data/images";
import { addressLine, mapsUrl, siteConfig, yearsInBusiness } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { PageHero } from "@/components/sections/PageHero";
import { NetworkLink } from "@/components/sections/NetworkLink";
import { TrustSection } from "@/components/sections/TrustSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { CTASection } from "@/components/sections/CTASection";
import { CoreAreaLinks } from "@/components/sections/CoreAreaLinks";
import { Container } from "@/components/shared/Container";

export const metadata: Metadata = buildMetadata({
  title: "About Shree Hanuman Mart",
  description:
    "Shree Hanuman Mart buys bulk scrap and clears industrial, commercial and residential premises. Learn how we work with businesses and property owners.",
  path: "/about",
  image: images.weighingScale,
});

// TODO(owner): add further verified history (team, vehicles, facilities) only when confirmed.
const values = [
  { title: "Clarity", body: "Quotations explain what we take and on what basis. Anything we cannot take is identified before work starts." },
  { title: "Respect for your site", body: "Collections are planned around production, building rules, neighbours and deadlines." },
  { title: "Responsible handling", body: "Recyclable material goes back into use. Regulated items are flagged, not quietly collected." },
  { title: "Fast communication", body: "Enquiries come in on WhatsApp and phone, where questions can be answered without delay." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${siteConfig.name}`}
        intro={`${siteConfig.name} buys scrap in bulk and clears premises — factories, warehouses, godowns, offices, shops and homes. We work with business owners, facility managers, contractors and property owners who want scrap and unwanted contents dealt with properly, in one transaction.`}
        crumbs={[{ name: "About", path: "/about" }]}
        quoteHref="/bulk-scrap#quote"
        quoteLabel="Get a bulk scrap quote"
      />
      <section className="py-16 sm:py-22">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
            <h2 className="text-[1.75rem] font-bold leading-tight text-ink sm:text-4xl">Our approach</h2>
            <p>
              Selling scrap in bulk is a commercial decision. Value depends on the grade, condition and quantity of the material,
              and on how easily it can be collected. We look at those details first, ask the questions that matter, and quote for
              the actual lot in front of us.
            </p>
            <p>
              Clearances follow the same principle. Before anything is moved, we agree what goes, what stays, how the site will be
              accessed and when the work will be done. The recyclable material is bought; everything else in scope is planned for.
            </p>
            <p>
              We deal in metals, paper and cardboard, plastics, electrical scrap, machinery and furniture. Where an item is
              regulated — such as some e-waste — we say so up front.
            </p>
          </div>
          <Image
            src={images.weighingScale.src}
            alt={images.weighingScale.alt}
            width={images.weighingScale.width}
            height={images.weighingScale.height}
            sizes="(min-width: 1024px) 440px, 100vw"
            loading="eager"
            className="mx-auto aspect-[3/4] w-full max-w-md rounded-sm bg-paper-deep object-cover lg:ml-auto"
          />
        </Container>
      </section>
      {siteConfig.foundedYear && siteConfig.address && (
        <section className="bg-forest py-16 text-paper sm:py-20" aria-labelledby="shop-title">
          <Container className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-16">
            <div>
              <h2 id="shop-title" className="text-[1.75rem] font-bold leading-tight sm:text-4xl">
                A Mahim scrap shop since {siteConfig.foundedYear}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-paper/80">
                {siteConfig.name} is our shop{siteConfig.shopName ? ` — ${siteConfig.shopName} —` : ""} on Mogal Lane in
                Mahim (West), which has been buying raddi, scrap metal, plastic, old furniture and electrical items from
                homes, shops and workplaces since {siteConfig.foundedYear}. That is {yearsInBusiness()}+ years of
                knowing Mumbai&apos;s scrap trade first-hand — the materials, the grades and the realities of collecting in
                the city&apos;s lanes and buildings.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-paper/80">
                Today the same team handles bulk lots and complete clearances across Mumbai, with free pickup from your home or
                workplace on order.
              </p>
            </div>
            <div className="border-l-4 border-signal pl-6">
              <p className="text-sm uppercase tracking-[0.14em] text-paper/60">Visit the shop</p>
              <address className="mt-2 text-lg not-italic leading-relaxed">{addressLine()}</address>
              <a
                href={mapsUrl() ?? "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-semibold text-signal underline"
              >
                Get directions
              </a>
            </div>
          </Container>
          <Container className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { img: images.shopBoard, caption: "Our shop board at Mogal Lane, Mahim (West)" },
              { img: images.shopFront, caption: "Shop entrance opposite United Industrial Estate" },
              { img: images.shopGodown, caption: "Sorted paper & scrap sacks with digital weighing inside" },
            ].map((item) => (
              <figure key={item.img.src} className="overflow-hidden rounded-sm border border-paper/15 bg-paper/5">
                <Image
                  src={item.img.src}
                  alt={item.img.alt}
                  width={item.img.width}
                  height={item.img.height}
                  sizes="(min-width: 640px) 360px, 100vw"
                  className="aspect-[3/4] w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-sm text-paper/80">{item.caption}</figcaption>
              </figure>
            ))}
          </Container>
        </section>
      )}
      <section className="border-y border-rule bg-white py-16 sm:py-20" aria-labelledby="values-title">
        <Container>
          <h2 id="values-title" className="text-[1.75rem] font-bold text-ink sm:text-4xl">
            How we work
          </h2>
          <dl className="mt-10 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="border-t-2 border-forest pt-5">
                <dt className="font-display text-lg font-bold text-ink">{v.title}</dt>
                <dd className="mt-2 leading-relaxed text-muted">{v.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>
      <ServicesSection title="Services" />
      <TrustSection title="What you can expect" />
      <NetworkLink />
      <CoreAreaLinks />
      <CTASection />
    </>
  );
}
