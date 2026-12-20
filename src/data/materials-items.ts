import type { Material } from "@/types/catalog";
import { siteConfig } from "@/config/site";
import { images } from "./images";

/**
 * Item-level pages for things people search for by name ("sell old AC",
 * "battery scrap", "laptop scrap"). Same rules as the rest of the catalogue:
 * no prices, no claims of authorisation that has not been confirmed.
 * TODO(owner): replace the reused stock photos with your own photos of these items.
 */

const eWasteRule = siteConfig.compliance.eWasteRegistration
  ? `Under the E-Waste (Management) Rules, 2022 these items are e-waste. ${siteConfig.compliance.eWasteRegistration}`
  : "Under India's E-Waste (Management) Rules, 2022, these appliances are e-waste and must ultimately reach a registered recycler or refurbisher. Tell us what you have before handing it over and we will confirm how each item will be handled.";

export const itemMaterials: Material[] = [
  {
    slug: "ac-appliance-scrap",
    name: "Old AC & Appliances",
    localAliases: ["Purana AC", "Split / Window AC", "Fridge", "Washing Machine"],
    summary: "Old split and window ACs, fridges, washing machines, coolers and other home appliances — working or not.",
    metaTitle: "Old AC Scrap Rate & Buyers in Mumbai — Split, Window, Fridge",
    metaDescription:
      "Sell an old split or window AC, fridge, washing machine or cooler in Mumbai, working or not. Free pickup on order — send a photo on WhatsApp for a price.",
    h1: "Sell your old AC, fridge or washing machine",
    intro: [
      "An old AC, fridge or washing machine still has value even when it no longer works. Inside are copper and aluminium coils, a compressor with copper windings, a steel or aluminium body and motors — all of which are recycled.",
      "Whether you are replacing one AC at home or clearing twenty from an office floor, send a photo of each unit and its label. We will tell you what it is worth, plan removal around your building's rules and collect it.",
    ],
    image: images.acAppliances,
    examples: [
      "Split ACs (indoor and outdoor units) and window ACs",
      "Single-door, double-door and side-by-side fridges",
      "Top-load and front-load washing machines",
      "Air coolers, geysers and microwave ovens",
      "Deep freezers, water coolers and commercial chillers (on discussion)",
    ],
    foundIn: ["Homes replacing appliances", "Offices and shops upgrading ACs", "Flats being cleared before sale or redevelopment", "Hotels, restaurants and commercial kitchens"],
    bulkRequirements: [
      "Type and number of units (e.g. 3 split ACs, 1 fridge)",
      "Approximate age and tonnage or size, if known",
      "Whether each unit works",
      "Whether ACs are still mounted on the wall or already removed",
      "Floor, lift and building rules for removal",
    ],
    valuationFactors: [
      "Copper or aluminium coil — copper-coil ACs are worth more",
      "Compressor present and intact",
      "Working condition — a working unit can be worth more than scrap",
      "Completeness: missing parts reduce the value",
      "Number of units in one pickup",
    ],
    faqs: [
      {
        question: "Do you buy an AC that does not work?",
        answer:
          "Yes. A non-working AC is valued on its copper or aluminium coils, compressor and metal body. Send a photo of the outdoor unit and the label so we can tell which coil it has.",
      },
      {
        question: "Can you remove a split AC that is still on the wall?",
        answer:
          "Tell us when you enquire. The refrigerant gas should be handled properly before the pipes are cut, so do not cut AC pipes yourself. We will plan the removal with you.",
      },
      {
        question: "Is it better to exchange my old AC or sell it as scrap?",
        answer:
          "If a brand exchange offer gives you more than the scrap value, take it. For units that are old, damaged or not eligible for exchange, selling as scrap is usually the better option. Send a photo and compare.",
      },
    ],
    extraSections: [
      {
        heading: "Scrap fridge buyer in Mumbai",
        paragraphs: [
          "Looking for a scrap fridge buyer in Mumbai? We buy old single-door, double-door and side-by-side fridges, deep freezers and water coolers, working or not. A non-working fridge is valued on its compressor, its copper or aluminium tubing and its steel body; a working one can be worth more.",
          "The refrigerant gas in a fridge should not be released into the air, so do not cut the pipes or take the compressor out yourself. Fridges are e-waste under the E-Waste (Management) Rules, 2022 — tell us what you have and we will confirm how each unit will be handled.",
        ],
        list: [
          "Type and size — single-door, double-door, side-by-side or deep freezer",
          "Whether it works, and whether the compressor is intact",
          "A photo of the fridge and its rating label",
          "Floor, lift and how the fridge can be carried out",
        ],
        links: [{ href: "/blog/purana-ac-fridge-washing-machine-kahan-bechein", label: "Purana AC, fridge, washing machine kahan bechein" }],
      },
    ],
    relatedServices: ["home-scrap-pickup", "office-scrap-clearance", "property-clearance"],
    scrapCategory: "e-waste",
    regulatoryNote: eWasteRule,
    published: true,
  },
  {
    slug: "battery-scrap",
    name: "Battery Scrap",
    localAliases: ["Purani Battery", "Inverter Battery", "Car / UPS Battery"],
    summary: "Old car, bike, inverter and UPS batteries collected from homes, garages, offices and shops.",
    metaTitle: "Battery Scrap Rate & Buyers in Mumbai — Car, Inverter, UPS",
    metaDescription:
      "Sell old car, bike, inverter and UPS batteries in Mumbai. Lead-acid battery scrap from homes, garages and offices — send the type and count on WhatsApp for a price.",
    h1: "Sell old car, inverter and UPS batteries",
    intro: [
      "Old lead-acid batteries — from cars, bikes, inverters and UPS systems — are one of the most recycled products in India, because the lead inside is recovered and reused.",
      "Waste batteries are covered by the Battery Waste Management Rules, 2022 and should go into the recycling chain, never into household garbage. Tell us the type and number of batteries and we will quote and collect them.",
    ],
    image: images.batteryScrap,
    examples: [
      "Car and bike batteries",
      "Inverter batteries (tubular and flat plate)",
      "UPS and battery-bank batteries from offices and server rooms",
      "Truck, tractor and commercial vehicle batteries",
      "Batteries from old emergency lights and solar systems (on discussion)",
    ],
    foundIn: ["Homes replacing an inverter battery", "Garages and service centres", "Offices and server rooms replacing UPS banks", "Shops, hospitals and housing societies with backup power"],
    bulkRequirements: [
      "Type of battery and approximate count",
      "Approximate size or capacity (Ah), if known",
      "Whether any battery is cracked or leaking",
      "Where they are kept and how they can be carried out",
    ],
    valuationFactors: [
      "Battery type and size — larger lead-acid batteries contain more lead",
      "Whether the casing is intact",
      "Number of batteries in the lot",
      "Lead market price on the day",
    ],
    faqs: [
      {
        question: "Do you buy lithium batteries from phones, laptops or e-bikes?",
        answer:
          "Lithium batteries are handled differently from lead-acid batteries. Tell us what you have and we will confirm whether we can take it or where it should go.",
      },
      {
        question: "One battery is leaking. What should I do?",
        answer:
          "Keep it upright in a plastic tub away from children, do not touch the acid, and mention it when you enquire so it can be collected safely.",
      },
    ],
    relatedServices: ["home-scrap-pickup", "office-scrap-clearance", "commercial-scrap-collection"],
    scrapCategory: "battery",
    regulatoryNote:
      "Waste batteries are covered by India's Battery Waste Management Rules, 2022 and must be recycled through the proper chain. Never dispose of batteries in household garbage.",
    published: true,
  },
  {
    slug: "computer-laptop-scrap",
    name: "Computer & Laptop Scrap",
    summary: "Old desktops, laptops, monitors, printers, servers and networking equipment from homes and offices.",
    metaTitle: "Old Computer & Laptop Scrap Buyers in Mumbai — CPU, Monitor",
    metaDescription:
      "Sell old computers, laptops, monitors, printers and servers in Mumbai. Office IT clearance with clear e-waste handling — wipe your data, send a list on WhatsApp.",
    h1: "Sell old computers, laptops and IT equipment",
    intro: [
      "Old CPUs, laptops, monitors, printers and servers pile up in offices and homes long after they are replaced. Their circuit boards, copper, aluminium and steel are all recyclable — but IT equipment is e-waste, so it has to be handled the right way.",
      "Before anything leaves your premises, wipe or remove the storage drives. Then send us a list or photos, and we will confirm what we can take and how it will be handled.",
    ],
    image: images.computerLaptopScrap,
    examples: [
      "Desktop CPUs, all-in-ones and laptops",
      "LCD/LED monitors and old CRT monitors",
      "Printers, copiers and scanners",
      "Servers, racks, switches and routers",
      "Keyboards, mice, cables and accessories in bulk",
    ],
    foundIn: ["Offices refreshing their IT", "Server and data rooms being decommissioned", "Schools, colleges and coaching centres", "Homes with old family computers"],
    bulkRequirements: [
      "List of items with approximate counts",
      "Whether storage drives have been wiped or removed",
      "Working or non-working",
      "Any paperwork your company needs for disposal",
    ],
    valuationFactors: [
      "Type and age of the equipment",
      "Working condition — newer working laptops can be worth more than scrap",
      "Completeness (RAM, drives, power supplies present)",
      "Quantity in one lot",
    ],
    faqs: [
      {
        question: "Do you wipe the data on old laptops?",
        answer:
          "Data security is the owner's responsibility. Wipe the drives with proper software or remove them before handover — keep the drives if you are unsure.",
      },
      {
        question: "We are an office with 50+ old computers. Can you take them all at once?",
        answer: "Yes, send a list or photos by floor. Collection is planned around your building's goods-lift and gate-pass rules.",
      },
    ],
    relatedServices: ["office-scrap-clearance", "home-scrap-pickup", "commercial-scrap-collection"],
    scrapCategory: "e-waste",
    regulatoryNote: eWasteRule.replace("these appliances are", "computers and IT equipment are"),
    published: true,
  },
  {
    slug: "cable-wire-scrap",
    name: "Cable & Wire Scrap",
    localAliases: ["Tamba Tar", "Aluminium Cable", "Armoured Wire"],
    summary: "Copper and aluminium cable, house wiring, power cable and armoured cable from rewiring and site work.",
    metaTitle: "Cable & Wire Scrap Rate in Mumbai — Copper & Aluminium",
    metaDescription:
      "Sell copper and aluminium cable and wire scrap in Mumbai — house wiring, power cable, armoured cable and offcuts from rewiring, sites and factories.",
    h1: "Cable and wire scrap",
    intro: [
      "Cable is bought for the metal inside it. Thick copper power cable with thin insulation is worth much more per kilo than thin house wiring with heavy insulation, and aluminium cable is valued below copper.",
      "Rewiring jobs, building redevelopment, electrical contractors and factories all produce cable scrap. Keep copper and aluminium cable apart, never burn the insulation, and send photos with an approximate weight for a quote.",
    ],
    image: images.wireScrap,
    examples: [
      "House wiring and flexible wires",
      "Copper power cable and armoured cable",
      "Aluminium cable and conductor",
      "Telephone, data and coaxial cable",
      "Cable offcuts and drum ends from sites",
    ],
    foundIn: ["Building rewiring and redevelopment", "Electrical contractors and panel builders", "Factories and plant maintenance", "Office and shop refits"],
    bulkRequirements: [
      "Copper or aluminium, if known",
      "Approximate weight or number of coils/drums",
      "Thickness of the cable (photo of a cut end helps)",
      "Whether it is mixed with other scrap",
    ],
    valuationFactors: [
      "Copper versus aluminium conductor",
      "Ratio of metal to insulation (thick cable is worth more per kilo)",
      "Armouring, sheathing and attachments",
      "Segregation and quantity",
      "Copper and aluminium market prices on the day",
    ],
    faqs: [
      {
        question: "Should I strip the cable before selling?",
        answer:
          "Stripped copper is valued higher, but stripping takes time and tools. Burning cable to remove insulation is dangerous and illegal — we can quote for cable as it is.",
      },
      {
        question: "How do I know if a cable is copper or aluminium?",
        answer: "Cut the end: copper is reddish-brown, aluminium is silver-white and lighter. Send a photo of the cut end if you are unsure.",
      },
    ],
    relatedServices: ["industrial-scrap-buying", "construction-scrap-clearance", "bulk-scrap-buying"],
    scrapCategory: "copper",
    published: true,
  },
  {
    slug: "glass-bottles",
    name: "Glass Bottles",
    summary: "Empty beer and glass bottles, jars and glass containers collected with your raddi and other scrap.",
    metaTitle: "Glass Bottle Scrap Buyers in Mumbai — Beer Bottles and Jars",
    metaDescription:
      "Sell empty beer bottles, glass bottles and jars in Mumbai along with your raddi and household scrap. Free pickup on order from homes, shops and restaurants.",
    h1: "Empty glass and beer bottles",
    intro: [
      "Empty beer bottles, glass bottles and jars are collected for reuse and recycling. They are usually sold together with raddi and other household scrap rather than on their own.",
      "Homes, bars, restaurants and caterers often have bottles stored in crates or cartons. Tell us roughly how many there are, and they can be picked up with the rest of your scrap.",
    ],
    image: images.glassBottles,
    examples: [
      "Empty beer bottles, loose or in crates",
      "Liquor bottles — whisky, rum, vodka and gin",
      "Wine and champagne bottles",
      "Glass soft-drink and sauce bottles",
      "Glass jars and containers",
      "Bottles in crates or cartons from bars, restaurants and caterers",
    ],
    foundIn: ["Homes and storerooms", "Bars, restaurants and caterers", "Shops and godowns", "Housing society scrap drives"],
    bulkRequirements: ["Approximate number of bottles or crates", "Whether bottles are whole and empty", "Where they are stored"],
    valuationFactors: ["Type of bottle (standard beer bottles are easiest to reuse)", "Whole versus broken glass", "Quantity", "Whether sold with other scrap in the same pickup"],
    faqs: [
      {
        question: "Do you take broken glass?",
        answer: "Broken glass has little value and needs careful handling. Mention it when you enquire and we will tell you whether it can be included.",
      },
      {
        question: "Do you buy liquor and wine bottles?",
        answer: "Yes, as long as they are whole and empty. They go in the same pickup as beer bottles, but are valued differently because most are recycled rather than reused.",
      },
    ],
    extraSections: [
      {
        heading: "Beer, liquor and wine bottles",
        paragraphs: [
          "Beer bottles in India mostly come in a few standard shapes and colours, so they are the easiest to wash and reuse — keep them in their crates or cartons. Liquor bottles come in many brand-specific shapes, and wine bottles are often thick green or dark glass; most of these go to glass recycling, so they are valued differently from beer bottles.",
        ],
        list: [
          "Beer bottles — loose, in crates or in cartons",
          "Whisky, rum, vodka and gin bottles",
          "Wine and champagne bottles",
          "Soft-drink, sauce and squash bottles and glass jars",
        ],
        links: [{ href: "/blog/sell-empty-glass-bottles-mumbai", label: "Where to sell empty glass bottles in Mumbai" }],
      },
      {
        heading: "Get a quotation for your bottles",
        paragraphs: [
          "Send a photo of the bottles, an approximate count or number of crates, and your area. Add any raddi, cartons or metal you want to sell, and everything is quoted and collected in one visit. Bars, restaurants and hotels can also ask for a regular pickup.",
        ],
        links: [
          { href: "#quote", label: "Fill in the quotation form" },
          { href: "/contact", label: "Contact us" },
        ],
      },
    ],
    relatedServices: ["home-scrap-pickup", "society-scrap-drive", "shop-clearance"],
    scrapCategory: "glass",
    published: true,
  },
  {
    slug: "wooden-furniture",
    name: "Old Wooden Furniture",
    summary: "Old sofas, beds, wooden almirahs, tables, chairs and other household furniture.",
    metaTitle: "Old Wooden Furniture Buyers in Mumbai — Sofa, Bed, Almirah",
    metaDescription:
      "Sell or clear old wooden furniture in Mumbai — sofas, beds, almirahs, dining tables and chairs. Usable furniture valued higher; free pickup on order.",
    h1: "Old wooden furniture",
    intro: [
      "Old furniture takes up the most space in a home that is being cleared, sold or redeveloped. Furniture in good condition can be reused and is valued higher; damaged or particle-board furniture has little value but still needs to be removed.",
      "Send photos of the pieces and tell us the floor and lift access. One visit can take the furniture together with raddi, appliances and metal.",
    ],
    image: images.woodenFurniture,
    examples: [
      "Sofas and sofa-cum-beds",
      "Beds, cots and mattresses (on discussion)",
      "Wooden almirahs, cupboards and showcases",
      "Dining tables, chairs and study tables",
      "Shop and office furniture made of wood",
    ],
    foundIn: ["Flats being emptied for sale, tenancy or redevelopment", "Families moving homes", "Shops and offices being refitted", "Storerooms and godowns"],
    bulkRequirements: ["Photos of each piece", "Condition — usable or broken", "Floor, lift and staircase details", "Date by which it must be removed"],
    valuationFactors: [
      "Material — solid wood, plywood or particle board",
      "Condition and reuse potential",
      "Size and how easily it can be carried out",
      "Whether it is cleared with other scrap in the same visit",
    ],
    faqs: [
      {
        question: "Will you take broken furniture that has no value?",
        answer: "Tell us what it is. It can often be removed in the same visit as the rest of your scrap, so you do not need separate labour.",
      },
      {
        question: "Can you take a large almirah out of an old building without a lift?",
        answer: "Mention the floor and staircase width. Large pieces sometimes need to be dismantled, which we plan for in advance.",
      },
    ],
    relatedServices: ["home-scrap-pickup", "property-clearance", "room-clearance"],
    scrapCategory: "furniture",
    published: true,
  },
  {
    slug: "drums-barrels",
    name: "Drums & Barrels",
    summary: "Empty plastic (HDPE) and metal (MS) drums, barrels and carboys from factories, shops and godowns.",
    metaTitle: "Drum & Barrel Scrap Buyers in Mumbai — Plastic and MS Drums",
    metaDescription:
      "Sell empty plastic (HDPE) and metal (MS) drums, barrels and carboys in Mumbai from factories, workshops and godowns. Declare what they held for a quote.",
    h1: "Empty drums and barrels",
    intro: [
      "Factories, workshops, paint shops and godowns end up with stacks of empty drums — plastic HDPE drums, metal MS drums and carboys. Clean, undamaged drums can be reused; damaged ones are recycled as plastic or metal.",
      "What the drum held matters. Drums that contained food-grade or harmless material are straightforward, while drums that held hazardous chemicals are handled under separate rules. Always tell us what they contained.",
    ],
    image: images.drumsBarrels,
    examples: [
      "200-litre HDPE plastic drums",
      "MS (metal) drums and barrels",
      "Carboys, jerry cans and smaller containers",
      "IBC tanks (on discussion)",
    ],
    foundIn: ["Factories and chemical users", "Paint, oil and lubricant dealers", "Food processing units", "Godowns and transport yards"],
    bulkRequirements: ["Type and number of drums", "What they held", "Whether they are empty, clean and capped", "Condition — whole, dented or cracked"],
    valuationFactors: ["Plastic or metal", "Previous contents and cleanliness", "Condition and reuse potential", "Quantity in one lot"],
    faqs: [
      {
        question: "Do you take drums that held chemicals or oil?",
        answer:
          "Drums that held hazardous chemicals are handled under separate rules and may need cleaning or a different channel. Tell us exactly what they contained before we discuss collection.",
      },
    ],
    relatedServices: ["industrial-scrap-buying", "commercial-scrap-collection", "godown-clearance"],
    scrapCategory: "plastic",
    published: true,
  },
  {
    slug: "old-utensils",
    name: "Old Utensils (Bartan)",
    localAliases: ["Purane Bartan", "Pital Bartan", "Tamba Bartan", "Steel Bartan"],
    summary: "Old steel, brass (pital), copper (tamba) and aluminium utensils, vessels and kitchenware.",
    metaTitle: "Old Utensils Scrap Buyers in Mumbai — Steel, Pital, Tamba",
    metaDescription:
      "Sell old steel, brass (pital), copper (tamba) and aluminium utensils in Mumbai — bartan, vessels, plates and kitchenware. Free pickup on order with your other scrap.",
    h1: "Sell old utensils — steel, pital, tamba and aluminium",
    intro: [
      "Old utensils are one of the most common things people sell from home. Steel thalis and dabbas, brass (pital) and copper (tamba) vessels, aluminium patilas and pressure cookers — each metal has its own value, and brass and copper are worth much more than steel or aluminium.",
      "Keep the metals apart if you can, and sell utensils together with your raddi and other scrap in one pickup.",
    ],
    image: images.oldUtensils,
    examples: [
      "Stainless steel thalis, katoris, dabbas and vessels",
      "Brass (pital) lotas, diyas, handis and decorative items",
      "Copper (tamba) pots, glasses and bottles",
      "Aluminium patilas, kadais and old pressure cookers",
      "Bulk utensils from caterers, hotels and canteens",
    ],
    foundIn: ["Kitchens and lofts at home", "Families clearing an old house", "Caterers, hotels and canteens", "Temples and community halls"],
    bulkRequirements: ["Which metals (steel, brass, copper, aluminium)", "Approximate weight or number of pieces", "Whether items have wooden or plastic handles"],
    valuationFactors: [
      "Metal — copper and brass are worth the most, then stainless steel and aluminium",
      "Weight",
      "Attachments such as plastic handles, wooden parts or rubber",
      "Whether metals are kept separate",
    ],
    faqs: [
      {
        question: "How can I tell brass from copper utensils?",
        answer: "Brass (pital) is yellow-gold; copper (tamba) is reddish-brown. Neither sticks to a magnet. Send a photo if you are unsure.",
      },
      {
        question: "Are old pressure cookers bought?",
        answer: "Yes. Aluminium and steel cookers are bought by weight; the rubber gasket and plastic handles reduce the weight slightly.",
      },
    ],
    relatedServices: ["home-scrap-pickup", "room-clearance", "society-scrap-drive"],
    scrapCategory: "brass",
    published: true,
  },
  {
    slug: "tv-mobile-scrap",
    name: "Old TV & Mobile Phones",
    summary: "Old LED, LCD and CRT TVs, mobile phones, tablets, set-top boxes and small electronics.",
    metaTitle: "Old TV & Mobile Phone Scrap Buyers in Mumbai — LED, LCD, CRT",
    metaDescription:
      "Sell old LED, LCD and CRT TVs, mobile phones, tablets and set-top boxes in Mumbai. Handled as e-waste — wipe your phone first and send a list on WhatsApp.",
    h1: "Old TVs, mobile phones and small electronics",
    intro: [
      "Old TVs, phones, tablets, set-top boxes, music systems and chargers collect in drawers and lofts in almost every home. They contain circuit boards and metals that can be recovered, but they are e-waste and need to go through the right channel.",
      "Before handing over a phone or tablet, back up your data, sign out of your accounts and factory-reset it. Then send a list or photos and we will confirm what we can take.",
    ],
    image: images.tvMobileScrap,
    examples: [
      "LED and LCD TVs and old CRT TVs",
      "Mobile phones and tablets",
      "Set-top boxes, DVD players and music systems",
      "Chargers, cables, remotes and small gadgets",
    ],
    foundIn: ["Homes upgrading their TV or phone", "Electronics shops and repair centres", "Offices and hotels replacing TVs", "Housing society e-waste drives"],
    bulkRequirements: ["List of items with counts", "Working or not", "Screen size for TVs", "Whether phones have been reset"],
    valuationFactors: ["Type and size", "Working condition — newer working phones are worth more through resale", "Completeness", "Quantity"],
    faqs: [
      {
        question: "How do I make my old phone safe to sell?",
        answer: "Back up your data, sign out of your Google or Apple account, remove the SIM and memory card, and do a factory reset.",
      },
      {
        question: "Do you take old CRT TVs?",
        answer: "Tell us what you have. CRT TVs are e-waste and need proper handling; we will confirm how they can be collected.",
      },
    ],
    relatedServices: ["home-scrap-pickup", "office-scrap-clearance", "society-scrap-drive"],
    scrapCategory: "e-waste",
    regulatoryNote: eWasteRule.replace("these appliances are", "TVs, phones and other electronics are"),
    published: true,
  },
  {
    slug: "demolition-scrap",
    name: "Building & Demolition Scrap",
    localAliases: ["Grills & Gates", "Lokhand Tank", "Malba Metal"],
    summary: "Grills, gates, shutters, water tanks, doors, window frames, pipes and steel from buildings being renovated or demolished.",
    metaTitle: "Building Demolition Scrap Buyers in Mumbai — Grills, Gates",
    metaDescription:
      "Sell recyclable scrap from building renovation and demolition in Mumbai — grills, gates, shutters, water tanks, doors, window frames, pipes and steel.",
    h1: "Building and demolition scrap",
    intro: [
      "When a building in Mumbai is renovated or goes for redevelopment, a lot of recyclable metal comes out before and during demolition: window grills, collapsible gates, rolling shutters, water tanks, pipes, railings, aluminium windows and steel sections.",
      "We buy the recyclable scrap — metal, wiring and fittings. Concrete, brick and mixed debris are construction and demolition waste and are handled through the municipal corporation's channels.",
    ],
    image: images.mixedScrapPile,
    examples: [
      "Window grills, collapsible gates and rolling shutters",
      "Overhead water tanks (iron and plastic) and pipes",
      "Railings, staircases and steel sections",
      "Aluminium windows, doors and frames",
      "Electrical wiring and fittings",
      "Wooden doors and window frames (on discussion)",
    ],
    foundIn: ["Buildings vacating for redevelopment", "Flats and shops being renovated", "Bungalows being demolished", "Contractors' sites"],
    bulkRequirements: ["What is to be removed and roughly how much", "Whether items are still fixed in place", "Society or developer permission to remove fixtures", "Site access and timing"],
    valuationFactors: ["Metal type and weight", "Whether items are already removed or still fixed", "Mixing with debris", "Quantity and loading access"],
    faqs: [
      {
        question: "Do you take concrete and brick debris?",
        answer: "No. Concrete, brick and mixed debris are construction and demolition waste and go through the municipal corporation's channels. We buy the recyclable metal and fittings.",
      },
      {
        question: "Who owns the grills and tanks in a redevelopment building?",
        answer: "Check with your society and the developer before selling fixtures from common areas or flats being handed over.",
      },
    ],
    relatedServices: ["construction-scrap-clearance", "property-clearance", "bulk-scrap-buying"],
    scrapCategory: "iron",
    published: true,
  },
];
