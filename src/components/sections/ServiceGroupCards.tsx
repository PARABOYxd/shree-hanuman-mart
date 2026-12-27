import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { images } from "@/data/images";
import { getService, serviceHref } from "@/lib/catalog";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

type ServiceGroup = {
  heading: string;
  body: string;
  image: (typeof images)[keyof typeof images];
  slugs?: string[];
  customLinks?: { label: string; href: string }[];
  all: { href: string; label: string };
};

const groups: ServiceGroup[] = [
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
  {
    heading: "Windows & invisible grills",
    body: "New 2-track & 3-track Domal aluminium windows, ready second-hand windows, and SS 316 balcony invisible grills — with old window exchange.",
    image: images.aluminiumWindows,
    customLinks: [
      { label: "New Domal sliding windows (2 & 3 track)", href: "/windows#window-options-title" },
      { label: "Balcony & window invisible grills (SS 316)", href: "/windows#invisible-grill" },
      { label: "Second-hand aluminium windows", href: "/windows#window-specs-title" },
      { label: "Free measurement & window quote", href: "/windows#quote" },
    ],
    all: { href: "/windows", label: "Explore windows & invisible grills" },
  },
];

/** Homepage overview: four clear service groups (scrap, clearance, dismantling, windows & invisible grills). */
export function ServiceGroupCards() {
  return (
    <section className="py-16 sm:py-22" aria-labelledby="services-title">
      <Container>
        <SectionHeading
          id="services-title"
          title="What we do"
          intro="Two clear divisions under one roof: bulk scrap buying, dismantling & complete clearance — and new Domal windows, second-hand windows & SS 316 invisible grills."
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {groups.map((g) => {
            const items = g.customLinks
              ? g.customLinks
              : (g.slugs ?? [])
                  .map(getService)
                  .filter((s) => s !== undefined)
                  .map((s) => ({ label: s.name, href: serviceHref(s) }));
            return (
              <li key={g.heading} className="flex flex-col overflow-hidden rounded-sm border border-rule bg-paper">
                <Image
                  src={g.image.src}
                  alt={g.image.alt}
                  width={g.image.width}
                  height={g.image.height}
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="aspect-[3/2] w-full bg-paper-deep object-cover"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-bold text-ink">{g.heading}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{g.body}</p>
                  <ul className="mt-5 flex-1 border-t border-rule">
                    {items.map((s) => (
                      <li key={s.href + s.label} className="border-b border-rule">
                        <Link
                          href={s.href}
                          className="group sl"
                        >
                          {s.label}
                          <ArrowRight className="sa" aria-hidden="true" />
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
