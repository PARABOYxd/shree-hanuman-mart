import type { BlogPost } from "@/types/blog";
import { images } from "./images";
import { mumbaiPosts } from "./blog-mumbai";
import { itemPosts } from "./blog-items";
import { guidePosts } from "./blog-guides";

/**
 * Blog articles. Practical, general guidance only — no prices, statistics or
 * claims about Shree Hanuman Mart's track record.
 * TODO(owner): review each article before launch and adjust to how you work.
 */
const generalPosts: BlogPost[] = [
  {
    slug: "how-to-sell-industrial-scrap-in-bulk",
    title: "How to sell industrial scrap in bulk without leaving money on the table",
    metaTitle: "How to sell industrial scrap in bulk at the best price",
    description:
      "A practical guide for factory and plant owners: how to inventory, segregate and present industrial scrap so a bulk buyer can quote accurately.",
    excerpt:
      "Most of the value in an industrial scrap lot is decided before the buyer arrives — by how it is sorted, described and stored.",
    publishedAt: "2026-11-30",
    image: images.metalParts,
    relatedServices: ["industrial-scrap-buying", "bulk-scrap-buying", "commercial-scrap-collection"],
    relatedMaterials: ["steel-scrap", "copper-scrap", "brass-scrap"],
    published: true,
    body: [
      { type: "p", text: "Industrial scrap is rarely one material. A typical manufacturing unit generates sheet offcuts, machining turnings, rejected parts, worn tooling, packaging and the occasional retired machine. Selling all of it as one undifferentiated heap is the fastest route — and usually the least valuable one." },
      { type: "p", text: "The steps below help you get a quotation that reflects what your scrap is actually worth, and make the collection itself straightforward." },
      { type: "h2", text: "1. List your scrap streams" },
      { type: "p", text: "Walk the plant and write down every type of scrap it produces, where it accumulates, and roughly how much there is now or how much is generated each month. Even approximate figures are useful. A buyer quoting on “about two tonnes of MS offcuts and 300 kg of brass turnings” can be far more precise than one quoting on “mixed scrap”." },
      { type: "h2", text: "2. Keep high-value metals separate" },
      { type: "p", text: "Copper, brass, aluminium and stainless steel are worth considerably more than iron and mild steel. When they end up mixed into a ferrous heap, they are often valued at or near the lower rate. Simple separate bins at the point where scrap is generated — beside a machining centre, in the maintenance store — preserve that value with very little effort." },
      { type: "ul", items: ["Copper wire and windings in one bin, away from steel", "Brass and aluminium turnings kept apart from steel chips", "Stainless steel offcuts separated from mild steel", "Packaging (cartons, film, pallets) collected separately from metal"] },
      { type: "h2", text: "3. Mind oil, moisture and attachments" },
      { type: "p", text: "Coolant-soaked turnings, wet cardboard and cables with heavy fittings all weigh more than the recoverable material they contain. Buyers account for this. Draining turnings, keeping paper and board under cover, and removing obvious attachments where practical generally improves the result." },
      { type: "h2", text: "4. Share photos and access details up front" },
      { type: "p", text: "Clear photos of each pile, its approximate size and the loading area help a buyer plan the right vehicle and labour. Mention gate timings, loading bay availability, height restrictions and whether a forklift is available. A collection planned around your site is faster and causes less disruption." },
      { type: "h2", text: "5. Decide between a one-time lot and regular collection" },
      { type: "p", text: "If your unit generates scrap continuously, a scheduled pickup avoids scrap building up on the floor and gives you a predictable process. For a one-time clear-out — before an audit, expansion or relocation — a single quotation covering everything is usually simpler." },
      { type: "h2", text: "6. Understand how the quotation works" },
      { type: "p", text: "Scrap rates follow commodity markets, so quotations are normally valid for a limited period. Ask how weight will be confirmed, when and how payment will be settled, and what documentation your accounts team needs. Agreeing these points before collection avoids disputes later." },
      { type: "p", text: "Prepared well, an industrial scrap sale becomes a routine operation rather than an occasional headache — and the floor space you recover is often worth as much as the scrap itself." },
    ],
  },
  {
    slug: "how-to-prepare-a-warehouse-for-clearance",
    title: "How to prepare a warehouse for clearance",
    description:
      "A step-by-step checklist for warehouse managers and owners preparing for a partial or complete clearance, including stock decisions, racking and handover planning.",
    excerpt:
      "A smooth warehouse clearance starts weeks before the vehicle arrives. Here is what to decide, document and communicate first.",
    publishedAt: "2026-11-30",
    image: images.warehouseAisle,
    relatedServices: ["warehouse-clearance", "godown-clearance", "commercial-scrap-collection"],
    relatedMaterials: ["cardboard-scrap", "plastic-scrap", "steel-scrap"],
    published: true,
    body: [
      { type: "p", text: "Whether you are freeing up bays for new inventory or vacating a leased warehouse, a clearance goes faster and recovers more value when the preparation is done properly. This checklist covers the decisions that matter most." },
      { type: "h2", text: "Set the scope and the deadline" },
      { type: "p", text: "Decide whether you need a partial clearance (selected bays or materials) or a complete clearance ahead of a handover. If there is a lease end date, work backwards from it and allow time for racking to be dismantled and the floor to be swept." },
      { type: "h2", text: "Separate what stays from what goes" },
      { type: "p", text: "Mark or move anything you intend to keep. Confusion on clearance day about which pallets belong to whom is the most common cause of delay. Colour-coded tape or a simple bay-by-bay list shared with the clearance team works well." },
      { type: "h2", text: "Check conditions attached to stock" },
      { type: "p", text: "Some brand owners require damaged or expired branded goods to be destroyed rather than resold. Check your contracts and client agreements before including such stock in a clearance, and tell the buyer about any conditions." },
      { type: "h2", text: "Inventory the racking and equipment" },
      { type: "ul", items: ["Number of racking bays, their height and whether they are still assembled", "Mezzanines, cages and shelving", "Pallets (wooden and plastic) and their approximate count", "Trolleys, pallet jacks and other material handling equipment", "Office furniture and electricals from the warehouse office"] },
      { type: "h2", text: "Photograph every bay" },
      { type: "p", text: "Photos of each aisle and bay let a buyer estimate quantities and plan vehicles and labour without repeated site visits. Include photos of the loading docks and approach road." },
      { type: "h2", text: "Plan dock time and safety" },
      { type: "p", text: "If the warehouse is still operating, agree which docks and time slots are available for clearance work. Dismantling racking at height needs proper equipment and supervision, so confirm how this will be done safely before work begins." },
      { type: "h2", text: "Agree the handover condition" },
      { type: "p", text: "Be clear about the condition you need the space left in — empty of contents, racking removed, floor swept — so the quotation reflects the real scope of work." },
    ],
  },
  {
    slug: "how-to-segregate-metal-scrap",
    title: "How to segregate metal scrap: a simple guide",
    description:
      "Learn to tell ferrous from non-ferrous metals, identify copper, brass, aluminium and stainless steel, and set up simple segregation that improves scrap value.",
    excerpt:
      "A magnet, a scratch test and a few separate bins are often all it takes to sort metal scrap properly.",
    publishedAt: "2026-11-30",
    image: images.scrapYardGrab,
    relatedServices: ["bulk-scrap-buying", "industrial-scrap-buying"],
    relatedMaterials: ["iron-scrap", "copper-scrap", "aluminium-scrap", "brass-scrap", "stainless-steel-scrap"],
    published: true,
    body: [
      { type: "p", text: "Metal scrap is valued by type and grade, and non-ferrous metals are worth considerably more than iron and steel. Segregating metal before you sell it is one of the simplest ways to improve what you receive." },
      { type: "h2", text: "Start with a magnet" },
      { type: "p", text: "Ferrous metals — iron and most steel — contain iron and are attracted to a magnet. Non-ferrous metals such as copper, brass, aluminium and most stainless steels are not, or only weakly. A strong magnet is the first and most useful sorting tool." },
      { type: "h2", text: "Identifying common non-ferrous metals" },
      { type: "ul", items: ["Copper: reddish-brown, bright when freshly cut or scratched; found in wire, tubing and windings", "Brass: yellow-gold and heavy; found in taps, valves, fittings and locks", "Aluminium: light, silvery-white and soft; found in window sections, castings and sheet", "Stainless steel: silvery and resistant to rust; many common grades are non-magnetic or only slightly magnetic"] },
      { type: "h2", text: "Separate by form as well as metal" },
      { type: "p", text: "Within one metal, form matters. Clean copper wire, insulated cable and copper attached to steel are graded differently. Aluminium sections, castings and turnings are separate grades too. Keep forms apart where it is practical." },
      { type: "h2", text: "Remove attachments where it is easy" },
      { type: "p", text: "Steel screws in aluminium frames, plastic handles on brass valves and rubber gaskets all reduce the grade. Removing them where it is quick and safe improves value. Never burn insulation off cable — it is hazardous and prohibited in many areas." },
      { type: "h2", text: "Set up bins where scrap is created" },
      { type: "p", text: "Segregation works best at the source. Put clearly labelled bins next to the machines, workbenches and maintenance stores where each type of scrap is generated, rather than trying to sort a mixed heap later." },
      { type: "p", text: "If you are unsure what a material is, photographs are usually enough for an experienced buyer to identify it." },
    ],
  },
  {
    slug: "factors-affecting-copper-scrap-value",
    title: "What affects the value of copper scrap?",
    description:
      "Why copper scrap quotations differ: purity, insulation, attachments, condition, quantity and international copper markets explained.",
    excerpt:
      "Two lots of copper scrap of the same weight can be valued very differently. These are the reasons why.",
    publishedAt: "2026-11-30",
    image: images.copperCoil,
    relatedServices: ["bulk-scrap-buying", "industrial-scrap-buying"],
    relatedMaterials: ["copper-scrap", "electrical-scrap", "brass-scrap"],
    published: true,
    body: [
      { type: "p", text: "Copper is one of the most valuable common scrap metals, so small differences in grade translate into meaningful differences in value. Understanding the factors below helps you prepare your copper and read a quotation." },
      { type: "h2", text: "Purity and form" },
      { type: "p", text: "Clean, bare, uncoated copper wire is the highest grade. Copper tubing, copper with solder or coatings, and mixed copper are graded lower. Copper attached to other metals — such as radiators or motors — is valued on its recoverable copper content." },
      { type: "h2", text: "Insulation" },
      { type: "p", text: "Insulated cable is valued on the copper it contains, so thin cable with heavy insulation is worth much less per kilo than thick cable. Stripping insulation raises the grade, but it takes time and tooling. Burning cable is hazardous and is not a safe or acceptable way to remove insulation." },
      { type: "h2", text: "Condition" },
      { type: "p", text: "Burnt, heavily oxidised or contaminated copper is graded below clean material. Oil, dirt and moisture also reduce the usable weight." },
      { type: "h2", text: "Segregation" },
      { type: "p", text: "Copper mixed with brass, aluminium or steel is valued lower than the same metals sold separately. Keeping copper in its own container is the single most effective step." },
      { type: "h2", text: "Quantity" },
      { type: "p", text: "Larger lots are more efficient to collect and process, which can be reflected in the quotation. Regular volumes from a business can also be quoted on agreed terms." },
      { type: "h2", text: "The copper market" },
      { type: "p", text: "Copper scrap rates follow international copper prices and currency movement, which change frequently. That is why quotations are valid for a limited time, and why a rate quoted weeks ago may not apply today." },
    ],
  },
];

export const posts: BlogPost[] = [...generalPosts, ...mumbaiPosts, ...itemPosts, ...guidePosts];
