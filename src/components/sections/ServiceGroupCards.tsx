import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { images } from "@/data/images";
import { getService, serviceHref } from "@/lib/catalog";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

const groups = [
  {
    heading: "Clearance",
    body: "Flats, offices, godowns and whole buildings emptied as one job, with the recyclable material bought.",
    image: images.godownStock,
    slugs: ["property-clearance", "office-scrap-clearance", "godown-clearance", "warehouse-clearance", "redevelopment-clearance"],
    all: { href: "/services#clearance", label: "All clearance services" },
  },
  {
    heading: "Dismantling & window removal",
    body: "Old windows and grills, and hotel, office, flat and bungalow interiors, taken out by our own labour. No civil work.",
    image: images.mumbaiHotelRoom,
    slugs: ["old-window-removal", "hotel-dismantling", "office-dismantling", "home-dismantling", "villa-bungalow-dismantling"],
    all: { href: "/dismantling", label: "How dismantling works" },
  },
  {
    heading: "Bulk scrap buying",
    body: "Metal, paper, plastic and machinery bought by weight, from one-time lots to regular factory output.",
    image: images.scrapBaleLift,
    slugs: ["bulk-scrap-buying", "industrial-scrap-buying", "old-machinery-buying", "annual-scrap-contract"],
    all: { href: "/services#buying", label: "All scrap buying services" },
  },
];

/** Homepage overview: three service groups as cards, each linking to its top services. */
export function ServiceGroupCards() {
  return (
    <section className="py-16 sm:py-22" aria-labelledby="services-title">
      <Container>
        <SectionHeading
          id="services-title"
          title="What we do"
          intro="Three kinds of work: clearing premises of everything that needs to go, dismantling interiors and old windows with our own labour, and buying scrap in bulk. Most jobs involve more than one."
        />
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {groups.map((g) => {
            const items = g.slugs.map(getService).filter((s) => s !== undefined);
            return (
              <li key={g.heading} className="flex flex-col overflow-hidden rounded-sm border border-rule bg-paper">
                <Image
                  src={g.image.src}
                  alt={g.image.alt}
                  width={g.image.width}
                  height={g.image.height}
                  sizes="(min-width: 1024px) 380px, 100vw"
                  className="aspect-[3/2] w-full bg-paper-deep object-cover"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-bold text-ink">{g.heading}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{g.body}</p>
                  <ul className="mt-5 flex-1 border-t border-rule">
                    {items.map((s) => (
                      <li key={s.slug} className="border-b border-rule">
                        <Link
                          href={serviceHref(s)}
                          className="group flex items-center justify-between gap-3 py-2.5 font-semibold text-ink hover:text-accent-strong"
                        >
                          {s.name}
                          <ArrowRight className="size-4 shrink-0 text-forest transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href={g.all.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-strong hover:underline">
                    {g.all.label} <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
