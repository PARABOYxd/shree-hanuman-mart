import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Drill,
  FileText,
  Layers,
  MapPin,
  Palette,
  Ruler,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Wrench,
} from "lucide-react";
import { images } from "@/data/images";
import { addressLine, mapsUrl, siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { resolveMaterials, resolveServices } from "@/lib/catalog";
import { getPublishedCities } from "@/lib/pseo";
import { serviceSchema } from "@/lib/seo/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ButtonLink } from "@/components/shared/Button";
import { PhoneButton, WhatsAppButton } from "@/components/shared/ContactButtons";
import { WindowEnquiryForm } from "@/components/forms/WindowEnquiryForm";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { RelatedLinks } from "@/components/sections/RelatedLinks";
import { CTASection } from "@/components/sections/CTASection";

const PAGE_TITLE = "Invisible Grill Installation & Aluminium Windows Mumbai";
const PAGE_DESCRIPTION =
  "Invisible grill installation in Mumbai by our own team for balconies & windows. New 2/3-track Domal sliding windows, second-hand stock & old grill exchange.";

export const metadata: Metadata = buildMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: "/windows",
  image: images.aluminiumWindows,
});

const options = [
  {
    badge: "Custom Made · Supply + Fitting",
    title: "New Domal & Sliding Windows",
    body: "Custom 2-track & 3-track Domal or regular aluminium sliding windows built to your opening sizes and quoted per sq. ft.",
    points: [
      "18mm, 25mm & 27mm Domal section options",
      "2-track, 3-track & SS mosquito net (jali) shutter",
      "5mm clear, one-way tinted, frosted or toughened glass",
      "Heavy bearing rollers, star lock & brush seal",
    ],
    cta: "Quote for new windows",
    href: "/windows?mode=buy-new#quote",
    featured: true,
  },
  {
    badge: "Ready Budget Stock",
    title: "Second-Hand / Used Windows",
    body: "Ready-to-fit second-hand aluminium sliding windows recovered intact from flat clearances and checked for smooth tracks and glass.",
    points: [
      "Inspect actual used frames at our Mahim shop",
      "Popular low-cost choice for shops & godowns",
      "2-track & 3-track sizes for rental & transit flats",
      "Supply only or fitted by our team",
    ],
    cta: "Check second-hand stock",
    href: "/windows?mode=buy-used#quote",
    featured: false,
  },
  {
    badge: "Full Exchange",
    title: "Old Window & Box Grill Exchange",
    body: "Upgrading an old flat or office? We remove existing aluminium sliding windows, MS safety grills and box grills, and deduct the metal value from your bill.",
    points: [
      "Full frame or shutter removal on any floor",
      "Balcony & box grills plus old glass carried away",
      "Old aluminium & iron weighed on a digital scale",
      "Adjusted in your new bill or paid on the spot",
    ],
    cta: "Book removal / exchange",
    href: "/windows?mode=exchange#quote",
    featured: false,
  },
  {
    badge: "Own Installation Team · Mumbai",
    title: "Invisible Grills",
    body: "Invisible grills for balconies, windows and open areas — thin steel wire safety fitted by our own team, without heavy bars blocking the light and view.",
    points: [
      "Balcony, window & open-area invisible grills",
      "Child, pet & bird safety",
      "Clear view, easy to clean",
      "Measured & fitted by our own team",
    ],
    cta: "Book invisible grill installation",
    href: "/windows?mode=invisible-grill#quote",
    featured: false,
  },
] as const;

const trustPillars = [
  {
    icon: MapPin,
    title: "Physical Mahim shop since 1998",
    body: "Visit Shop No. 1, Mogal Lane in Mahim (West) to see window sections, glass samples and ready used stock in person before ordering.",
  },
  {
    icon: Wrench,
    title: "Single team: removal to fitting",
    body: "No chasing one contractor to strip old frames and another to fit new ones. Our own team coordinates removal, supply and installation.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent old-metal adjustment",
    body: "Your old aluminium frames and MS grills are weighed in front of you on a digital scale so you get full credit against your order.",
  },
  {
    icon: Sparkles,
    title: "Clear scope up front",
    body: "Written quote before work starts. We handle removal, new window supply and fitting; if wall sill plastering is needed, we confirm that clearly.",
  },
];

const steps = [
  { title: "Share sizes or photos", body: "Send approximate width × height, number of windows, your area and whether old frames are coming out." },
  { title: "Visit & options", body: "We inspect openings for custom new windows, or share matching used sizes available at our Mahim shop." },
  { title: "Clear quotation", body: "One quote covering new or used windows, fitting, and the scrap value credited for any old windows and grills." },
  { title: "Removal & installation", body: "Old frames and glass come out cleanly and your windows are delivered or fitted on the agreed date." },
];

const heroSpecs = [
  { code: "01 · Profiles", label: "Domal 18mm, 25mm, 27mm & Jindal-grade" },
  { code: "02 · Tracks & Net", label: "2-track, 3-track & SS mosquito jali" },
  { code: "03 · Finishes & Glass", label: "Powder-coated, anodized & 5mm–8mm glass" },
  { code: "04 · Grills & Exchange", label: "Invisible grills · old windows & MS box grills" },
] as const;

const trackSystems = [
  {
    name: "2-Track Sliding Window",
    fit: "Standard & compact rooms",
    detail: "Two smooth glass shutters in regular or 18mm/25mm Domal section for everyday room openings.",
  },
  {
    name: "3-Track Domal + Mosquito Net",
    fit: "Most popular in Mumbai",
    detail: "Two glass shutters with a separate third track for an SS mosquito net (machar jali) shutter — fresh air without insects.",
  },
  {
    name: "Bathroom Louvers & Exhaust Cut",
    fit: "Bathrooms, kitchens & ducts",
    detail: "Glass louver ventilators with exhaust fan cutouts and openable casement windows sized for wet utility areas.",
  },
] as const;

const frameFinishes = [
  { name: "Dark Bronze Anodized", note: "Most popular Mumbai flat exterior shade", swatch: "#3d3129" },
  { name: "Natural Silver Anodized", note: "Coastal rust-resistant metallic finish", swatch: "#b8bec2" },
  { name: "Powder-Coated White", note: "Bright white society renovation match", swatch: "#f2f1ec" },
  { name: "Matte Charcoal Black", note: "Sleek modern office & home elevation", swatch: "#232624" },
  { name: "Teak Wood Finish", note: "Wood-grain look with aluminium durability", swatch: "#7a5436" },
] as const;

const glassHardware = [
  { label: "5mm Clear Float Glass", note: "Standard bright daylight glass for bedrooms and halls" },
  { label: "One-Way Reflective Tinted & Frosted", note: "Solar heat reduction, privacy tint and bathroom frosted panes" },
  { label: "Toughened Safety Glass", note: "Heavy impact resistance for balcony sliders and high-rise flats" },
  { label: "Heavy Rollers, Star Lock & Brush Seal", note: "Smooth bearing rollers, concealed/star locks and wool-pile dust seal" },
] as const;

const invisibleGrillSteps = [
  {
    icon: Ruler,
    step: "1",
    title: "Site visit & measurement",
    body: "Our fitter visits your flat or office, measures every balcony, window and open area, and checks the wall, railing and floor height before quoting.",
  },
  {
    icon: FileText,
    step: "2",
    title: "Written quote",
    body: "You get a clear quote with the wire, spacing, track colour and fitting included. Removing an old MS safety grill is adjusted in the same bill.",
  },
  {
    icon: Drill,
    step: "3",
    title: "Track & anchor fitting",
    body: "Aluminium tracks are levelled and fixed at the top and bottom with anchors suited to concrete, brick or the railing — no guesswork drilling.",
  },
  {
    icon: SlidersHorizontal,
    step: "4",
    title: "Wire fitting & tensioning",
    body: "Stainless steel wires are run at even spacing between the tracks and pulled taut one by one with locking fittings, so no wire hangs loose.",
  },
  {
    icon: ShieldCheck,
    step: "5",
    title: "Safety check & handover",
    body: "Every wire is checked for tension and alignment, drilling dust is cleared, and we show you how to clean and care for the grill.",
  },
] as const;

const invisibleGrillPoints = [
  "Fitted by our own installation team, not outside labour",
  "Drop sheets and clean-up, so your flat stays usable the same day",
  "Old MS safety grill removed, weighed and credited against your bill",
  "Invisible grills and new or second-hand windows in one order",
  "Flats, societies, shops and offices across Mumbai, Thane & Navi Mumbai",
] as const;

const exchangeSteps = [
  { step: "1", title: "Old windows & MS box grills out", body: "Our crew removes old sliding shutters, frames, glass, safety grills and box grills cleanly." },
  { step: "2", title: "Weighed on a digital scale", body: "Old aluminium frames and MS grill weight is checked transparently in front of you at market rates." },
  { step: "3", title: "Adjusted in your per sq. ft. bill", body: "Your scrap credit lowers the new or second-hand window bill directly — or is paid on the spot." },
] as const;

const faqs = [
  {
    question: "Do you supply both Domal section and regular aluminium sliding windows?",
    answer:
      "Yes. We custom-make both 18mm, 25mm and 27mm Domal section windows as well as budget regular sliding sections — in 2-track or 3-track with an SS mosquito net (jali) shutter, quoted per sq. ft. after site measurement.",
  },
  {
    question: "Do you also sell second-hand / used aluminium sliding windows?",
    answer:
      "Yes. Intact second-hand aluminium windows recovered from flat and office clearances are checked for straight frames, smooth rollers and glass, and kept ready at our Mahim (West) shop at lower budget prices.",
  },
  {
    question: "Can you remove my old windows, MS safety grills and box grills in the same order?",
    answer:
      "Yes. Our team removes old aluminium windows, window grills, balcony grills and box grills (along with old glass), weighs the metal on a digital scale in front of you, and deducts that value from your new or used window bill.",
  },
  {
    question: "Can I visit your Mahim shop to inspect Domal sections and second-hand stock?",
    answer:
      `Yes. Visit ${addressLine() ?? "Mogal Lane, Mahim (West), Mumbai"}, Monday to Saturday 9 AM–8 PM and Sunday 9 AM–6 PM. Send your width × height on WhatsApp first if you want us to check matching second-hand window sizes before you come.`,
  },
  {
    question: "What is an invisible grill and how does it keep a balcony safe?",
    answer:
      "An invisible grill is a row of thin stainless steel wires fixed between top and bottom tracks across a balcony, window or open area. The wires are set close enough to stop children, pets and birds from slipping through the gap, while keeping the light and the view clear. The wires are pulled tight and locked into the tracks so they cannot be pushed apart by hand.",
  },
  {
    question: "Do you install invisible grills for balconies and windows?", 
    answer:
      "Yes. We install invisible grills across Mumbai with our own fitting team. We measure the balcony, window or open area on site, fix the top and bottom tracks with anchors, run the stainless steel wires at even spacing and check the tension of every wire before handover. Share photos or the approximate width and height on WhatsApp to book a visit.",
  },
  {
    question: "How long does invisible grill installation take?",
    answer:
      "Most balcony and window openings are done in a single visit, usually a few hours to a full day depending on the number of openings, floor height and lift access. We confirm the date and time in your written quote.",
  },
  {
    question: "Can you fit invisible grills and new windows in the same order?",
    answer:
      "Yes. New or second-hand windows, invisible grills, and removal of old frames or MS grills can be done in one job. The old metal is weighed on a digital scale and credited against your bill.",
  },
  {
    question: "Do you do civil masonry or granite sill plaster work?",
    answer:
      "No. We remove old frames cleanly, supply and fit new or second-hand aluminium windows, and clear all glass and metal scrap. Any wet cement plastering or granite sill repair, if needed, is handled by a mason.",
  },
  {
    question: "Which areas of Mumbai do you cover for site measurement and fitting?",
    answer:
      "Our shop is in Mahim (West), so Dadar, Prabhadevi, Lower Parel, Matunga, Bandra and Khar are quickest, and we cover all of Mumbai as well as Thane, Navi Mumbai and Bhiwandi for flat, society and office orders.",
  },
];

export default function WindowsPage() {
  const img = images.aluminiumWindows;
  const shopAddress = addressLine();
  const mapLink = mapsUrl();

  return (
    <>
      <JsonLd
        data={serviceSchema(
          { name: PAGE_TITLE, metaDescription: PAGE_DESCRIPTION },
          "/windows",
        )}
      />
      <JsonLd
        data={serviceSchema(
          {
            name: "Invisible Grill Installation in Mumbai",
            metaDescription:
              "Invisible grill installation for balconies, windows and open areas in Mumbai by our own fitting team: site measurement, top and bottom track fitting, stainless steel wire tensioning and safety check.",
          },
          "/windows#invisible-grill",
          getPublishedCities(),
        )}
      />

      {/* Flagship dark forest hero matching homepage showroom quality */}
      <section className="relative overflow-hidden bg-forest text-paper" aria-labelledby="windows-hero-title">
        <Container className="py-10 sm:py-14 lg:py-18">
          <div className="[&_a]:text-paper/75 [&_a:hover]:text-paper [&_span]:text-paper/55">
            <Breadcrumbs items={[{ name: "Windows & invisible grills", path: "/windows" }]} />
          </div>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-signal">
                Mahim (West), Mumbai · Since {siteConfig.foundedYear ?? 1998}
              </p>
              <h1 id="windows-hero-title" className="mt-3 text-[2.2rem] font-extrabold leading-[1.06] sm:text-5xl">
                Aluminium windows &amp; invisible grill installation in Mumbai
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/85">
                Order brand-new 2-track &amp; 3-track Domal or regular aluminium sliding windows with mosquito net shutter and site fitting,
                pick up second-hand windows, get invisible grills for balconies and windows fitted by our own team, or exchange old frames and MS box grills for instant scrap credit.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Window service highlights">
                {["Domal & standard sections", "Second-hand stock ready", "Invisible grills for balconies", "Old window & box grill exchange"].map((h) => (
                  <li
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-full border border-paper/20 bg-forest-soft px-3.5 py-1.5 text-sm font-medium text-paper"
                  >
                    <Check className="size-3.5 text-signal" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href="#quote" variant="primary" size="lg" placement="windows-hero">
                  Get a window quote
                </ButtonLink>
                <WhatsAppButton
                  variant="light"
                  placement="windows-hero"
                  size="lg"
                  topic="new or used aluminium windows"
                  label="Send sizes on WhatsApp"
                />
                <PhoneButton variant="light" placement="windows-hero" size="lg" />
              </div>
            </div>
            <div className="relative">
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                priority
                loading="eager"
                sizes="(min-width: 1280px) 580px, (min-width: 1024px) 45vw, 100vw"
                className="aspect-[4/3] w-full rounded-sm bg-forest-soft object-cover"
              />
              <div className="absolute -bottom-3 -left-3 hidden h-20 w-20 border-b-4 border-l-4 border-signal lg:block" aria-hidden="true" />
            </div>
          </div>

          {/* Architectural showroom spec strip */}
          <dl className="mt-10 grid gap-px overflow-hidden rounded-sm border border-paper/15 bg-paper/15 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {heroSpecs.map((spec) => (
              <div key={spec.code} className="bg-forest-deep/85 px-5 py-4">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-signal">{spec.code}</dt>
                <dd className="mt-1 text-sm font-medium text-paper/95">{spec.label}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Three clear buyer options */}
      <section className="py-16 sm:py-22" aria-labelledby="window-options-title">
        <Container>
          <SectionHeading
            id="window-options-title"
            title="Choose what fits your flat, shop or site"
            intro="Buy new custom-fitted windows, save with inspected used stock, or combine old window removal with a replacement order."
          />
          <ul className="mt-12 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
            {options.map((opt) => (
              <li
                key={opt.title}
                className={`flex flex-col rounded-sm border p-7 ${
                  opt.featured
                    ? "border-forest-deep bg-forest text-paper shadow-[0_22px_48px_-24px_rgba(15,38,29,0.55)]"
                    : "border-rule bg-white"
                }`}
              >
                <p
                  className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                    opt.featured ? "text-signal" : "text-accent-strong"
                  }`}
                >
                  {opt.badge}
                </p>
                <h3 className={`mt-3 font-display text-2xl font-bold ${opt.featured ? "text-paper" : "text-ink"}`}>
                  {opt.title}
                </h3>
                <p className={`mt-3 leading-relaxed ${opt.featured ? "text-paper/80" : "text-muted"}`}>{opt.body}</p>
                <ul
                  className={`mt-6 flex-1 space-y-2.5 border-t pt-5 text-[0.95rem] ${
                    opt.featured ? "border-paper/15 text-paper/90" : "border-rule text-ink-soft"
                  }`}
                >
                  {opt.points.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <Check
                        className={`mt-0.5 size-4 shrink-0 ${opt.featured ? "text-signal" : "text-accent"}`}
                        aria-hidden="true"
                      />
                      {pt}
                    </li>
                  ))}
                </ul>
                <Link
                  href={opt.href}
                  className={`mt-7 inline-flex items-center gap-1.5 font-semibold underline-offset-4 hover:underline ${
                    opt.featured ? "text-signal hover:text-paper" : "text-forest hover:text-accent-strong"
                  }`}
                >
                  {opt.cta} <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Invisible grills: professional installation by our own team */}
      <section
        id="invisible-grill"
        className="scroll-mt-20 border-t border-signal/25 bg-forest py-16 text-paper sm:py-22"
        aria-labelledby="invisible-grill-title"
      >
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-signal">
                <ShieldCheck className="size-4" aria-hidden="true" /> Own installation team · Mumbai
              </p>
              <h2
                id="invisible-grill-title"
                className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl"
              >
                Invisible grill installation in Mumbai for balconies &amp; windows
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-paper/85">
                We do not only supply invisible grills — our own trained fitters install them across Mumbai. We measure each
                balcony, window or open area on site and fix the grill in your flat, society or office, on its own or
                along with new windows. Thin stainless steel wires give safety for children, pets and birds without heavy
                MS bars blocking the light and view.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Invisible grill installation highlights">
                {["Own fitters", "Site measurement up front", "Clean finishing", "All Mumbai covered"].map((h) => (
                  <li
                    key={h}
                    className="inline-flex items-center gap-1.5 rounded-full border border-paper/20 bg-forest-soft px-3.5 py-1.5 text-sm font-medium text-paper"
                  >
                    <Check className="size-3.5 text-signal" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href="/windows?mode=invisible-grill#quote" variant="primary" size="lg" placement="invisible-grill">
                  Book invisible grill installation
                </ButtonLink>
                <WhatsAppButton
                  variant="light"
                  placement="invisible-grill"
                  size="lg"
                  topic="invisible grill installation"
                  label="Send balcony photos"
                />
              </div>
            </div>
            <figure className="relative">
              <Image
                src={images.invisibleGrillInstallation.src}
                alt={images.invisibleGrillInstallation.alt}
                width={images.invisibleGrillInstallation.width}
                height={images.invisibleGrillInstallation.height}
                sizes="(min-width: 1280px) 580px, (min-width: 1024px) 45vw, 100vw"
                className="aspect-[3/2] w-full rounded-sm border border-paper/15 bg-forest-soft object-cover"
              />
              <figcaption className="mt-3 text-sm text-paper/70">
                Our fitters fixing the top track and stainless steel wires on a Mumbai balcony.
              </figcaption>
            </figure>
          </div>

          {/* Installation process by our own team */}
          <div className="mt-14 lg:mt-18">
            <h3 className="font-display text-2xl font-bold text-paper sm:text-[1.7rem]">
              How our team installs your invisible grill
            </h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-paper/80">
              A professional invisible grill job is more than tying wires. Here is what our fitters do from the first visit to handover.
            </p>
            <ol className="mt-8 grid gap-px overflow-hidden rounded-sm border border-paper/15 bg-paper/15 sm:grid-cols-2 lg:grid-cols-5">
              {invisibleGrillSteps.map(({ icon: Icon, step, title, body }) => (
                <li key={step} className="flex flex-col bg-forest-deep/85 p-5">
                  <div className="flex items-center justify-between">
                    <Icon className="size-5 text-signal" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-paper/45">Step {step}</span>
                  </div>
                  <p className="mt-4 font-display text-lg font-bold leading-snug text-paper">{title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/75">{body}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Finished look + why our team */}
          <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
            <figure>
              <Image
                src={images.invisibleGrillBalcony.src}
                alt={images.invisibleGrillBalcony.alt}
                width={images.invisibleGrillBalcony.width}
                height={images.invisibleGrillBalcony.height}
                sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 100vw"
                className="aspect-[4/3] w-full rounded-sm border border-paper/15 bg-forest-soft object-cover"
              />
              <figcaption className="mt-3 text-sm text-paper/70">
                The finished grill: thin wires, even spacing and a clear view out.
              </figcaption>
            </figure>
            <div>
              <h3 className="font-display text-2xl font-bold text-paper sm:text-[1.7rem]">
                Why get your invisible grill fitted by our team
              </h3>
              <ul className="mt-5 space-y-3 border-t border-paper/15 pt-5 text-[0.97rem] text-paper/85">
                {invisibleGrillPoints.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-paper/70">
                Common jobs: flat balconies, utility areas, high-rise windows, terraces, shops and offices.
              </p>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-6">
                <Link
                  href="/windows?mode=invisible-grill#quote"
                  className="inline-flex items-center gap-1.5 font-semibold text-signal underline-offset-4 hover:text-paper hover:underline"
                >
                  Get an invisible grill quote <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/blog/invisible-grill-installation-mumbai"
                  className="inline-flex items-center gap-1.5 font-semibold text-paper/85 underline underline-offset-4 hover:text-paper"
                >
                  Invisible grill installation guide <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Showroom specifications & architectural finishes */}
      <section className="border-t border-rule bg-white py-16 sm:py-22" aria-labelledby="window-specs-title">
        <Container>
          <SectionHeading
            id="window-specs-title"
            title="Showroom specifications &amp; finishes"
            intro="Built to suit modern Mumbai homes, shops and society renovations — inspect finishes and glass options in person at our Mahim shop."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {/* Track systems */}
            <div className="rounded-sm border border-rule bg-paper/55 p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-forest">
                <SlidersHorizontal className="size-5" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-ink">Sliding &amp; track options</h3>
              </div>
              <ul className="mt-5 space-y-4 border-t border-rule pt-5">
                {trackSystems.map((item) => (
                  <li key={item.name}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-ink">{item.name}</p>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent-strong">
                        {item.fit}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Frame finishes with visual colour swatches */}
            <div className="rounded-sm border border-rule bg-paper/55 p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-forest">
                <Palette className="size-5" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-ink">Powder-coated &amp; anodized shades</h3>
              </div>
              <ul className="mt-5 space-y-3.5 border-t border-rule pt-5">
                {frameFinishes.map((f) => (
                  <li key={f.name} className="flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className="size-8 shrink-0 rounded-sm border border-ink/15"
                      style={{ backgroundColor: f.swatch }}
                    />
                    <div>
                      <p className="text-sm font-semibold text-ink">{f.name}</p>
                      <p className="text-xs text-muted">{f.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Glass & hardware */}
            <div className="rounded-sm border border-rule bg-paper/55 p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-forest">
                <Layers className="size-5" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-ink">Glass &amp; hardware choices</h3>
              </div>
              <ul className="mt-5 space-y-4 border-t border-rule pt-5">
                {glassHardware.map((g) => (
                  <li key={g.label} className="flex gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-ink">{g.label}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">{g.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Exchange credit callout bar */}
          <div className="mt-8 rounded-sm border border-forest/20 bg-forest text-paper p-6 sm:p-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-paper/15 pb-5">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-signal">
                  <Scale className="size-4" aria-hidden="true" /> Old-for-New Exchange Advantage
                </p>
                <h3 className="mt-2 font-display text-xl font-bold sm:text-2xl">
                  Lower your upgrade bill with your old windows &amp; grills
                </h3>
              </div>
              <Link
                href="/windows?mode=exchange#quote"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-signal hover:text-paper hover:underline underline-offset-4"
              >
                Estimate exchange quote <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <ol className="mt-6 grid gap-6 md:grid-cols-3">
              {exchangeSteps.map((s) => (
                <li key={s.step} className="flex gap-3.5">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-sm bg-forest-soft text-xs font-bold text-signal">
                    {s.step}
                  </span>
                  <div>
                    <p className="font-semibold text-paper">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-paper/75">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Physical shop & buyer trust section */}
      <section className="border-y border-rule bg-paper-deep/60 py-16 sm:py-20" aria-labelledby="windows-trust-title">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div>
            <SectionHeading
              id="windows-trust-title"
              title="Real shop, real stock, one team"
              intro="Buying windows or replacing frames across a lived-in home needs reliable people and clear pricing—not guesswork."
            />
            {shopAddress && (
              <div className="mt-7 rounded-sm border border-rule bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest">Visit &amp; inspect</p>
                <p className="mt-2 font-semibold text-ink">{siteConfig.shopName ?? siteConfig.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{shopAddress}, {siteConfig.address?.region}</p>
                <p className="mt-2 text-sm text-ink-soft">Mon–Sat: 9:00 AM – 8:00 PM · Sun: 9:00 AM – 6:00 PM</p>
                {mapLink && (
                  <a
                    href={mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-strong hover:underline"
                  >
                    Open shop location in Google Maps <ArrowRight className="size-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
          <dl className="grid content-start gap-6 sm:grid-cols-2">
            {trustPillars.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-sm border border-rule bg-white p-6">
                <Icon className="size-6 text-forest" aria-hidden="true" />
                <dt className="mt-4 font-display text-lg font-bold text-ink">{title}</dt>
                <dd className="mt-2 text-[0.96rem] leading-relaxed text-muted">{body}</dd>
              </div>
            ))}
          </dl>
        </Container>
        <Container className="mt-10">
          <div className="mx-auto max-w-xl overflow-hidden rounded-sm border border-rule bg-white p-2 shadow-xs">
            <Image
              src={images.visitingCardWindowsGrill.src}
              alt={images.visitingCardWindowsGrill.alt}
              width={images.visitingCardWindowsGrill.width}
              height={images.visitingCardWindowsGrill.height}
              sizes="(min-width: 640px) 576px, 100vw"
              className="h-auto w-full rounded-xs"
            />
          </div>
        </Container>
      </section>

      {/* Dedicated Window Enquiry Form */}
      <section id="quote" className="scroll-mt-20 bg-white py-14 sm:py-22" aria-labelledby="window-quote-title">
        <Container className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10">
          <div className="lg:col-start-1 lg:row-start-1">
            <h2 id="window-quote-title" tabIndex={-1} className="text-[1.75rem] font-bold leading-tight text-ink focus:outline-none sm:text-4xl">
              Request a window quote
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">
              Choose new windows, used stock or old-frame exchange. WhatsApp opens with your details ready to send.
            </p>
          </div>
          <div className="border-t-4 border-forest bg-paper p-5 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <WindowEnquiryForm context="New & used windows page" />
          </div>
          <div className="lg:col-start-1 lg:row-start-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-forest">What happens next</h3>
            <ol className="mt-4 space-y-4 text-[0.97rem] text-ink-soft">
              <li className="border-l-2 border-accent pl-4">WhatsApp opens with your requirement and reference ID.</li>
              <li className="border-l-2 border-accent pl-4">Just share photos or a rough window count — no exact sizes needed first.</li>
              <li className="border-l-2 border-accent pl-4">We check second-hand stock, quote old window rates, or book a site measurement.</li>
            </ol>
            <div className="mt-8 border-t border-rule pt-6">
              <p className="text-[0.95rem] text-muted">Prefer to call directly?</p>
              <p className="mt-1 font-display text-xl font-bold text-forest">{siteConfig.contact.phoneDisplay}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <PhoneButton placement="window-enquiry-aside" />
                <WhatsAppButton placement="window-enquiry-aside" variant="outline" topic="new or used aluminium windows" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ProcessSection steps={steps} title="How ordering or exchanging windows works" tone="light" />
      <FAQSection faqs={faqs} title="New & used windows: common questions" />
      <RelatedLinks
        services={resolveServices(["old-window-removal", "redevelopment-clearance", "home-dismantling"])}
        materials={resolveMaterials(["aluminium-scrap", "iron-scrap"])}
      />
      <CTASection
        title="Planning new windows, invisible grills or replacing old ones?"
        quoteHref="#quote"
        quoteLabel="Get a window quote"
        topic="new or used aluminium windows"
      />
    </>
  );
}
