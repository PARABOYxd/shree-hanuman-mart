import type { City, LocationMaterial, LocationService } from "@/types/location";

/** Mumbai city page and city-level service/material pages. Coverage confirmed by the owner on 2026-11-30. */

export const mumbai: City = {
  slug: "mumbai",
  name: "Mumbai",
  state: "Maharashtra",
  serviceCoverageStatus: "confirmed",
  description:
    "Bulk scrap dealer and clearance service across Mumbai — offices, shops, godowns, factories, homes and buildings, with Lower Parel to Khar Road as our core area.",
  localContent: [
    "Shree Hanuman Mart buys scrap in bulk and clears premises across Mumbai — South Mumbai, the Western and Central line suburbs, and the Harbour line. Our core area is the Western Line stretch from Lower Parel to Khar Road: Lower Parel, Prabhadevi, Dadar, Matunga, Mahim, Bandra and Khar.",
    "Mumbai packs very different premises close together. Corporate offices fill Nariman Point, Lower Parel, Worli, BKC, Andheri and Powai. Industrial estates line Andheri East, L. B. S. Marg from Kurla to Mulund, Charkop and the Mahul belt. Wholesale markets crowd Masjid Bunder and Dadar, and old residential buildings across the city are being redeveloped. Each produces a different mix of scrap — office furniture and IT, cartons and shop fixtures, metal offcuts and machinery, or the entire contents of a flat. What many people call bhangar or raddi, we buy at bulk scale, and we clear the rest of the space with it.",
    "Collecting in Mumbai is mostly about access. Office towers control goods lifts and gate passes, markets restrict loading in busy hours, and many lanes are too narrow for large vehicles. Tell us about these conditions when you enquire, so the vehicle, labour and timing are planned before collection day.",
  ],
  coveredAreas: ["South Mumbai", "Western Line suburbs", "Central Line suburbs", "Harbour Line"],
  localFaqs: [
    {
      question: "Which parts of Mumbai do you cover?",
      answer:
        "All of Mumbai — South Mumbai, the Western Line from Churchgate to Dahisar, the Central Line suburbs up to Mulund and the Harbour Line. Lower Parel to Khar Road is our core area. We also collect in Thane, Navi Mumbai and Bhiwandi. Anywhere else nearby, send your PIN code and we will tell you honestly whether we can collect.",
    },
    {
      question: "Are you a bhangarwala or raddiwala?",
      answer:
        "We do the same job at a larger scale. We buy bhangar (metal and mixed scrap) and raddi (paper and cardboard) in bulk, along with furniture, machinery and plastic, and clear complete premises — not just a few kilos at the door.",
    },
    {
      question: "Can you collect from a high-rise office or residential building?",
      answer:
        "Yes. Share the floor, goods-lift availability and any building or society rules on timings and gate passes, and the collection is planned around them.",
    },
    {
      question: "Do you collect from narrow lanes and market areas?",
      answer:
        "Mention the lane width and loading point in your enquiry. Vehicle size and timing are chosen to suit the access, for example outside peak market hours.",
    },
  ],
  published: true,
};

const svc = (e: Omit<LocationService, "citySlug" | "coverageConfirmed" | "published">): LocationService => ({
  citySlug: "mumbai",
  coverageConfirmed: true,
  published: true,
  ...e,
});

const mat = (e: Omit<LocationMaterial, "citySlug" | "coverageConfirmed" | "published">): LocationMaterial => ({
  citySlug: "mumbai",
  coverageConfirmed: true,
  published: true,
  ...e,
});

export const mumbaiServices: LocationService[] = [
  svc({
    serviceSlug: "bulk-scrap-buying",
    seoTitle: "Bulk Scrap Dealer in Mumbai — Sell Scrap by the Tonne",
    seoDescription:
      "Sell bulk scrap anywhere in Mumbai — metal, paper, plastic, machinery and mixed loads from offices, factories, godowns and sites. Quotation on WhatsApp.",
    uniqueDescription: [
      "Selling scrap in Mumbai piece by piece to small buyers takes time and rarely gets the best value for a large lot. Shree Hanuman Mart buys scrap in bulk anywhere in Mumbai, so an entire lot — from a factory floor in Andheri East, a godown in Masjid Bunder or a redevelopment site in Khar — is quoted, collected and settled as one transaction.",
    ],
    localDetails: [
      "Bulk lots in Mumbai usually come from four places: industrial estates in Andheri East, along L. B. S. Marg and in Charkop; trading godowns in South Mumbai and Dadar; office relocations in Lower Parel, Worli, BKC and Powai; and buildings vacating for redevelopment across the suburbs.",
      "Tell us the material, an approximate quantity and the pickup location. Access details — lane width, goods lift, gate timings — matter as much as weight in Mumbai, because they decide the vehicle and labour needed.",
    ],
    faqs: [
      {
        question: "Can you collect a bulk lot from a building with no vehicle access at the door?",
        answer:
          "Yes. Mention how far the material must be carried to the nearest loading point. Labour is planned for it in the quotation.",
      },
    ],
  }),
  svc({
    serviceSlug: "industrial-scrap-buying",
    seoTitle: "Industrial Scrap Buyers in Mumbai — MIDC, LBS Marg, Charkop",
    seoDescription:
      "Industrial scrap buyers for Mumbai units — Andheri MIDC, Marol, Saki Naka, LBS Marg, Charkop, Mahul. Offcuts, turnings, rejects, machinery. Regular pickups.",
    uniqueDescription: [
      "Mumbai's manufacturing is concentrated in a few belts: MIDC Andheri, Marol, SEEPZ and Saki Naka in Andheri East; the industrial units along L. B. S. Marg from Kurla through Ghatkopar, Vikhroli and Bhandup to Mulund; the small-scale units of Charkop in Kandivali; and the Mahul–Trombay industrial area near Chembur.",
    ],
    localDetails: [
      "Units in these belts generate sheet metal offcuts, machining turnings, rejected components, electrical scrap and packaging every month. Space is expensive in Mumbai, so scrap that sits on the floor has a real cost — a regular pickup keeps it moving.",
      "Share each scrap stream your unit produces and the approximate monthly quantity. Industrial estates often have gate-entry rules and loading hours; include them so pickups are scheduled correctly.",
    ],
  }),
  svc({
    serviceSlug: "office-scrap-clearance",
    seoTitle: "Office Scrap Clearance in Mumbai — Furniture, AC, Cabling",
    seoDescription:
      "Office clearance across Mumbai — Nariman Point, Lower Parel, Worli, BKC, Andheri, Powai. Workstations, almirahs, partitions, AC and cabling removed and bought.",
    uniqueDescription: [
      "Mumbai's offices are spread across several business districts — Fort and Nariman Point, Lower Parel and Worli, Bandra Kurla Complex, Andheri East, Goregaon, Malad and Powai — and companies move between them often. Every move, downsizing or refit leaves behind workstations, chairs, steel storage, partitions, air conditioners, cabling and years of files.",
    ],
    localDetails: [
      "Most office towers in Mumbai require gate passes, a building permit for contractors and fixed goods-lift slots, often after office hours or at weekends. Share your building's process and the handover date when you enquire, and the clearance is planned within those rules.",
      "IT equipment is e-waste and is checked against the rules before collection. Wipe or remove drives before handover.",
    ],
  }),
  svc({
    serviceSlug: "shop-clearance",
    seoTitle: "Shop Clearance in Mumbai — Fixtures, Racks and Old Stock",
    seoDescription:
      "Shop and showroom clearance across Mumbai — Dadar, Crawford Market, Linking Road, Ghatkopar and more. Racks, counters, fixtures and old stock cleared and bought.",
    uniqueDescription: [
      "From wholesale lanes around Crawford Market and Masjid Bunder to retail streets in Dadar, Linking Road and Ghatkopar, Mumbai's shops change hands and get refitted constantly. When that happens, racks, counters, display units, signage, electricals and leftover stock all have to go — usually before a fixed handover date.",
    ],
    localDetails: [
      "Market areas restrict loading during trading hours, so shop clearances in Mumbai are typically planned early in the morning or after closing. Share the market's rules, the nearest point a vehicle can stop and your handover date.",
      "Lofts and godowns attached to shops often hold years of old stock and cartons — include them in the same enquiry.",
    ],
  }),
  svc({
    serviceSlug: "property-clearance",
    seoTitle: "Flat & Building Clearance in Mumbai Before Redevelopment",
    seoDescription:
      "Complete flat, bungalow and building clearance in Mumbai before sale, new tenancy or redevelopment. Furniture, appliances, raddi and metal fixtures bought.",
    uniqueDescription: [
      "Redevelopment is reshaping Mumbai. Old buildings, chawls and bungalows from South Mumbai to Borivali and Mulund are being vacated, and every flat has to be emptied before handover to the developer. Flats are also cleared for sale, new tenants or after a family moves away.",
    ],
    localDetails: [
      "A complete clearance covers furniture, appliances, utensils, books and raddi, and metal fixtures such as grills, collapsible gates, water tanks and pipework. Many older buildings have no lift or a small one, so mention the floor and staircase access.",
      "For a building with several flats, one quotation can cover all of them. Share the number of flats and the developer's handover date.",
    ],
  }),
  svc({
    serviceSlug: "construction-scrap-clearance",
    seoTitle: "Construction & Demolition Scrap Buyers in Mumbai",
    seoDescription:
      "Recyclable scrap bought from Mumbai construction, redevelopment and renovation sites — TMT and rebar, MS sections, pipes, scaffolding, grills, wiring.",
    uniqueDescription: [
      "With redevelopment projects and infrastructure work across Mumbai, construction sites generate a steady flow of recyclable metal: surplus and cut TMT bars, MS sections, pipes, scaffolding and shuttering material, and — during demolition — old grills, gates, window frames and wiring.",
    ],
    localDetails: [
      "Sites in Mumbai often have restricted hours for heavy vehicles and limited space to store scrap, so phased pickups as material is generated usually work best. Share the site location, the material and your site supervisor's preferred timings.",
      "We buy the recyclable scrap. Concrete, brick and mixed debris are construction and demolition waste and go through the channels set by the municipal corporation.",
    ],
  }),
  svc({
    serviceSlug: "old-machinery-buying",
    seoTitle: "Old Machinery Buyers in Mumbai — Sell Disused Machines",
    seoDescription:
      "Sell old or non-working machines in Mumbai — lathes, presses, compressors, generators, printing and packaging machines from units in MIDC, LBS Marg, Charkop.",
    uniqueDescription: [
      "Mumbai's older industrial units — in Andheri East, along L. B. S. Marg, in Charkop and in the mill and dock districts — hold many machines that no longer earn their floor space: lathes, presses, compressors, generators, printing and packaging machines.",
    ],
    localDetails: [
      "Removing a machine in Mumbai usually means planning around narrow access, upper-floor units and limited parking for lifting equipment. Share the make, model, condition, approximate weight and photos including the nameplate, plus details of the access and whether the machine is still bolted down.",
      "Electrical and utility disconnection must be done by your own authorised electrician before removal.",
    ],
  }),
  svc({
    serviceSlug: "godown-clearance",
    seoTitle: "Godown Clearance in Mumbai — Old Stock, Cartons, Racks",
    seoDescription:
      "Godown and loft clearance across Mumbai — Masjid Bunder, Dadar, Sewri, Wadala, Kurla, Dahisar. Old stock, cartons, racks and scrap cleared and bought.",
    uniqueDescription: [
      "Mumbai's godowns range from lofts above shops in Masjid Bunder and Dadar to port-side storage in Sewri and Wadala, workshop godowns in Kurla and transport yards near the Dahisar and Mulund check nakas. Over time they fill with old stock, cartons, broken racks and unused equipment.",
    ],
    localDetails: [
      "Share photos or a short video of the godown, its floor and access, and anything you want to keep. Godowns in market areas are usually cleared outside trading hours; port-side and highway godowns are easier for larger vehicles.",
      "If the godown is being handed back to a landlord, include the handover date so the clearance is finished in time.",
    ],
  }),
];

export const mumbaiMaterials: LocationMaterial[] = [
  mat({
    materialSlug: "copper-scrap",
    seoTitle: "Copper Scrap Buyers in Mumbai — Wire, Cable, AC Tubing",
    seoDescription:
      "Sell copper scrap in Mumbai — bare and insulated wire, cable from rewiring, AC tubing, motor windings and busbars. Graded and quoted from photos.",
    uniqueContent: [
      "In Mumbai, copper scrap comes mainly from three sources: rewiring during office refits and building redevelopment, the city's huge number of air-conditioning installations being replaced, and electrical contractors, panel builders and motor-rewinding workshops in areas such as Lamington Road, Kurla and Andheri East.",
      "Copper is valued by grade, so segregation matters. Keep bare wire, insulated cable, AC tubing and windings separate where you can, and send photos with approximate weights. Never burn cable to remove insulation — it is unsafe and illegal in Mumbai. Quotations follow copper market rates and are valid for a limited period.",
    ],
  }),
  mat({
    materialSlug: "iron-scrap",
    seoTitle: "Iron Scrap Buyers in Mumbai — Grills, Gates, Heavy Iron",
    seoDescription:
      "Sell iron scrap in bulk in Mumbai — grills, gates, water tanks, machine bodies and heavy melting scrap from redevelopment, workshops and factories.",
    uniqueContent: [
      "Redevelopment across Mumbai releases large quantities of iron: grills, collapsible gates, old water tanks, staircases, railings and pipework from buildings being demolished, alongside machine bodies and heavy scrap from workshops in Kurla, Byculla, Andheri East and along L. B. S. Marg.",
      "Iron is sold by weight, so it is usually worth selling once it reaches bulk quantities. Share approximate weight or the number and size of items, whether they are still fixed in place, and the loading access. Heavy and light iron are graded differently, and quotations follow ferrous market rates.",
    ],
  }),
  mat({
    materialSlug: "paper-scrap",
    seoTitle: "Raddi & Paper Scrap Buyers in Mumbai — Bulk Office Records",
    seoDescription:
      "Bulk raddi buyer in Mumbai — old office files and records, newspapers, books and printing waste from offices, schools, printers and housing societies.",
    uniqueContent: [
      "Raddi — old newspapers, books, files and paper — is one of Mumbai's most common kinds of scrap. In bulk, it comes from office record rooms in Fort, Nariman Point and BKC, schools and colleges, printing presses, and housing societies collecting raddi from many flats at once.",
      "Dry, reasonably clean paper is valued better, and removing plastic covers and binders helps. For office records, plan how confidential documents will be destroyed before they leave your premises. Share the approximate number of bundles, boxes or kilos and where they are stored.",
    ],
  }),
  mat({
    materialSlug: "office-furniture",
    seoTitle: "Old Office Furniture Buyers in Mumbai — Workstations, Almirahs",
    seoDescription:
      "Sell or clear old office furniture in Mumbai — workstations, chairs, steel almirahs, filing cabinets and conference tables from offices across the city.",
    uniqueContent: [
      "Mumbai's offices are refitted and relocated constantly — between Fort, Lower Parel, Worli, BKC, Andheri, Goregaon and Powai — and each move leaves behind workstations, chairs, steel almirahs, filing cabinets, lockers and conference furniture.",
      "Steel furniture is bought as scrap by weight, and furniture in good condition may be valued higher. Particle-board furniture has little value but still has to leave the building, and can be included in the same quotation. Share counts or photos, the floor and goods-lift timings, and your building's gate-pass process.",
    ],
  }),
  mat({
    materialSlug: "steel-scrap",
    seoTitle: "Steel & Lokhand Scrap Buyers in Mumbai — MS, TMT, Patra",
    seoDescription:
      "Sell mild steel (MS), TMT bar ends, angles, channels, sheets and patra scrap in bulk across Mumbai — fabrication, redevelopment and factory lots.",
    uniqueContent: [
      "Mild steel (lokhand / MS) scrap in Mumbai comes heavily from fabrication workshops in Andheri East, Marol, Charkop and along L. B. S. Marg, as well as building redevelopment and infrastructure construction sites across the city.",
      "Clean, sorted TMT bar ends, MS angles, channels, beams, plates, GI pipes, scaffolding props and sheet-metal offcuts (patra) are weighed on calibrated digital scales and quoted honestly by thickness and grade. Share approximate tonnage, lengths, whether dismantling or gas-cutting is needed, and commercial vehicle access on WhatsApp for a prompt bulk quotation anywhere in Mumbai.",
    ],
  }),
  mat({
    materialSlug: "brass-scrap",
    seoTitle: "Brass (Pital) Scrap Buyers in Mumbai — Taps, Valves, Turnings",
    seoDescription:
      "Sell brass (pital) scrap in Mumbai — old plumbing taps, valves, hardware, castings, utensils and workshop turnings. Graded and weighed digitally.",
    uniqueContent: [
      "Brass (pital) scrap in Mumbai comes from plumbing contractors, building and bathroom renovations, hardware traders around Lohar Chawl and Grant Road, household utensils, and precision machining units in MIDC and L. B. S. Marg generating brass turnings, borings and rejected components.",
      "Clean yellow brass (pital) separated from iron screws, rubber washers or plastic handles fetches top market value. Send clear photos showing the lot and approximate weight on WhatsApp so our team can grade the brass accurately, confirm today's rate range, and schedule doorstep pickup.",
    ],
  }),
  mat({
    materialSlug: "aluminium-scrap",
    seoTitle: "Aluminium Scrap Buyers in Mumbai — Sections, Windows, Sheets",
    seoDescription:
      "Sell aluminium scrap (hindalium, window frames, partition sections, castings, cables and turnings) in bulk across Mumbai. Free pickup on order.",
    uniqueContent: [
      "Office refits in BKC, Lower Parel, Andheri and Powai release large quantities of extruded aluminium partition sections, sliding window frames, door channels and false-ceiling grids, while automotive and engineering workshops add cast aluminium parts, sheets, conductor wire and dry machining turnings.",
      "Keeping extruded sections separate from iron screws, rubber gaskets and glass improves valuation, though we also quote for intact frames and mixed household aluminium (hindalium) utensils as-is. Send photos, approximate weight and pickup location on WhatsApp for quick Mumbai-wide pickup and on-the-spot payment.",
    ],
  }),
  mat({
    materialSlug: "stainless-steel-scrap",
    seoTitle: "Stainless Steel (SS) Scrap Buyers in Mumbai — Kitchen & Process",
    seoDescription:
      "Sell stainless steel (SS 304/316) scrap in Mumbai — commercial kitchen sinks, tables, hotel equipment, pipes, tanks and sheets. Digital weighing.",
    uniqueContent: [
      "Stainless steel scrap in Mumbai comes from commercial kitchens, hotels, canteens and restaurants in Colaba, Bandra, Dadar and Andheri, pharmaceutical and food processing units along L. B. S. Marg and Marol MIDC, and residential building railings, tanks and household utensils.",
      "Scrap value depends closely on the alloy grade (such as SS 304 and SS 316 versus magnetic SS 202 or 400 series) and whether items are free of mild-steel frames and insulation. Share photos, known grade and approximate weight on WhatsApp for an accurate bulk quote.",
    ],
  }),
  mat({
    materialSlug: "cardboard-scrap",
    seoTitle: "Carton & Gatta Scrap Buyers in Mumbai — Corrugated Boxes",
    seoDescription:
      "Bulk carton box (gatta / khokha) scrap buyers in Mumbai — wholesalers, e-commerce godowns, shops and housing societies. Regular pickups arranged.",
    uniqueContent: [
      "Wholesale markets in Masjid Bunder, Crawford Market, Kalbadevi and Dadar, along with e-commerce fulfilment godowns, supermarkets, malls and factories across Mumbai, generate huge volumes of flattened corrugated carton boxes (gatta / khokha) every single week.",
      "Dry, flattened cartons stacked neatly away from rain and moisture are fast to load and quote cleanly. Whether you have a one-time godown clearance or weekly commercial carton accumulation, share your approximate weight, loading dock access and preferred market hours on WhatsApp to book a regular pickup.",
    ],
  }),
  mat({
    materialSlug: "plastic-scrap",
    seoTitle: "Plastic Scrap Buyers in Mumbai — Crates, Drums, Film, Moulded",
    seoDescription:
      "Sell bulk plastic scrap in Mumbai — HDPE crates, blue plastic drums, stretch wrap, pipes and moulded industrial rejects. Free pickup on order.",
    uniqueContent: [
      "Godowns, beverage and dairy distributors, factories and commercial complexes across Mumbai generate bulky plastic scrap including HDPE crates, blue plastic drums, carboys, LDPE stretch wrap, PVC pipes and moulded industrial rejects or runners.",
      "Sorting rigid plastic (crates, drums, pallets) from soft film and keeping containers clean and empty of liquids improves value considerably. Send clear photos, approximate count or weight and pickup location on WhatsApp — any drums or containers that previously held chemicals, solvents, paints or oils must be declared clearly up front so safe handling can be confirmed.",
    ],
  }),
  mat({
    materialSlug: "cable-wire-scrap",
    seoTitle: "Cable & Wire Scrap Buyers in Mumbai — Copper & Armoured Wire",
    seoDescription:
      "Sell old electrical wire, armoured cable and tamba/aluminium tar in Mumbai from rewiring, office refits and contractors. Never burn cable — sell as-is.",
    uniqueContent: [
      "Office refits, building rewiring and electrical contractors across Mumbai produce substantial copper (tamba) and aluminium cable scrap — including PVC-insulated house wiring, heavy armoured power cable, telecom/network cabling and contractor offcuts.",
      "Never burn cable insulation to extract bare metal; burning wire is dangerous, illegal in Mumbai and lowers copper quality. Instead, send close-up photos showing the cut cross-section, conductor thickness and whether the core is reddish copper or silver aluminium, and we will quote honestly for the cable as it is.",
    ],
  }),
  mat({
    materialSlug: "ac-appliance-scrap",
    seoTitle: "Old AC & Appliance Scrap Buyers in Mumbai — Split, Window, Fridge",
    seoDescription:
      "Sell old or non-working split ACs, window ACs, fridges and washing machines anywhere in Mumbai. Transparent digital weighing and instant UPI/cash payment.",
    uniqueContent: [
      "Homeowners, offices, hotels and housing societies across Mumbai replace hundreds of split ACs, window ACs, refrigerators, deep freezers and washing machines every season. Even non-working or damaged units carry valuable copper or aluminium condenser coils, compressors and steel bodies.",
      "Send a photo of the indoor and outdoor AC unit or appliance nameplate on WhatsApp. Do not cut refrigerant pipes yourself; tell us if the AC is still mounted on the wall so removal can be planned safely and in line with India's E-Waste Rules.",
    ],
  }),
];
