import Image from "next/image";
import { Check } from "lucide-react";
import { images } from "@/data/images";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container";
import { ButtonLink } from "@/components/shared/Button";
import { WhatsAppButton } from "@/components/shared/ContactButtons";
import { PickupTimingNote } from "@/components/shared/PickupTimingNote";

const points = [
  ...(siteConfig.foundedYear ? [`Since ${siteConfig.foundedYear}, own scrap shop in Mahim (West), Mumbai`] : []),
  "Bulk scrap dealer & buyer — metal, raddi, cardboard, e-waste & furniture",
  "Complete godown, office, shop & flat clearance + dismantling",
  "New Domal sliding windows, second-hand stock & SS 316 invisible grills",
];

export function HeroSection() {
  const img = images.scrapYardGrab;
  return (
    <section className="relative overflow-hidden bg-forest text-paper" aria-labelledby="hero-title">
      <Container className="grid items-center gap-10 py-14 sm:py-18 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-22">
        <div>
          <h1 id="hero-title" className="text-[2.35rem] font-extrabold leading-[1.05] sm:text-5xl lg:text-[3.45rem]">
            Bulk scrap dealer, scrap buyer &amp; clearance services in Mumbai
          </h1>
          <p className="mt-3 text-sm font-medium tracking-wide text-paper/75">
            Since 1998 · Free doorstep pickup · Digital weighing · Mahim (W), Mumbai
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80 sm:text-xl">
            From bulk scrap buying (metal, raddi, cardboard, e-waste, machinery) and godown, office &amp; flat clearance to
            new 2-track &amp; 3-track Domal aluminium sliding windows, balcony invisible grills and old window exchange — send
            photos on WhatsApp for a quick quotation.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="#quote" variant="primary" size="lg" placement="hero">
              Get a scrap / clearance quote
            </ButtonLink>
            <ButtonLink href="/windows" variant="outlineLight" size="lg" placement="hero-windows">
              Windows &amp; Invisible Grills
            </ButtonLink>
            <WhatsAppButton variant="light" placement="hero" size="lg" label="WhatsApp us" />
          </div>
          <PickupTimingNote onDark className="mt-4" />
          <ul className="mt-10 space-y-3 border-t border-paper/15 pt-7 text-[0.98rem] text-paper/85">
            {points.map((p) => (
              <li key={p} className="flex gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-signal" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <Image
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            priority
            loading="eager"
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 100vw"
            className="aspect-[4/3] w-full rounded-sm bg-forest-soft object-cover"
          />
          <div className="absolute -bottom-3 -left-3 hidden h-24 w-24 border-b-4 border-l-4 border-signal lg:block" aria-hidden="true" />
        </div>
      </Container>
    </section>
  );
}
