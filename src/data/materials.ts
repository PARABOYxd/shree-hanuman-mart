import type { Material } from "@/types/catalog";
import { siteConfig } from "@/config/site";
import { images } from "./images";
import { itemMaterials } from "./materials-items";

/**
 * Materials catalogue. No prices are published anywhere: scrap rates move with
 * metal and paper markets and depend on grade, so every page asks for details
 * and quotes individually.
 *
 * TODO(owner): set `published: false` for any material Shree Hanuman Mart does not
 * buy. Unpublished materials 404 and drop out of menus, links and the sitemap.
 */

const eWasteNote = siteConfig.compliance.eWasteRegistration
  ? `E-waste in India is regulated under the E-Waste (Management) Rules, 2022. ${siteConfig.compliance.eWasteRegistration}`
  : "E-waste in India is regulated under the E-Waste (Management) Rules, 2022, and must ultimately reach a registered recycler or refurbisher. Before handing over any e-waste, tell us what you have. We will confirm clearly whether we can take it, or which channel it needs to go through.";

const coreMaterials: Material[] = [
  {
    slug: "iron-scrap",
    name: "Iron Scrap",
    localAliases: ["Loha", "Lokhand", "Bhangar", "Cast Iron"],
    summary: "Cast iron, wrought iron and heavy melting scrap from machines, structures and fittings.",
    metaTitle: "Iron, Loha & Lokhand Scrap Buyers in Mumbai — Cast Iron",
    metaDescription:
      "Sell iron (loha / lokhand) scrap in bulk: cast iron, heavy melting scrap, grills, gates and bhangar in Mumbai. Share quantity & location for a quote.",
    h1: "Iron scrap",
    intro: [
      "Iron is the most common scrap by weight. It turns up in almost every clearance: machine beds and bodies, grills and gates, old pipes, manhole covers, brackets, frames and structural pieces.",
      "Because it is sold by weight, iron scrap is usually worth selling once it reaches bulk quantities. Grade matters: heavy, clean cast iron is valued differently from light, rusted or mixed iron.",
    ],
    image: images.ironScrap,
    examples: [
      "Cast iron machine beds, housings and pulleys",
      "Grills, gates, shutters and railings",
      "Heavy melting scrap: thick plates, beams and offcuts",
      "Old pipes, valves and manhole covers",
      "Light iron: sheets, tins and thin sections",
    ],
    foundIn: ["Factories and workshops", "Demolition and renovation sites", "Old residential and commercial buildings", "Warehouses with retired racking and fixtures"],
    bulkRequirements: [
      "Approximate weight, or the number and size of large items",
      "Whether the lot is mostly heavy iron, light iron or mixed",
      "Whether items are loose, stacked or still fixed in place",
      "Loading access for a commercial vehicle",
    ],
    valuationFactors: [
      "Heavy or light grade, and thickness of the material",
      "Cast iron versus mild steel and mixed ferrous scrap",
      "Rust, paint, concrete or other attachments",
      "Quantity in the lot and how easily it can be loaded",
      "Prevailing ferrous scrap market rates at the time of quotation",
    ],
    faqs: [
      {
        question: "Is rusted iron still saleable?",
        answer: "Yes. Surface rust is normal for iron scrap. Heavy corrosion reduces the usable metal weight, which is reflected in the quotation.",
      },
      {
        question: "How is iron scrap weighed?",
        answer: "Iron scrap is valued by weight. How and where the weight is confirmed for your lot is agreed as part of the quotation.",
      },
    ],
    ratePage: {
      sections: [
        {
          heading: "Lokhand bhangar rate per kg: reading the range",
          paragraphs: [
            "If you searched for the lokhand bhangar rate per kg or the bhangar loha rate today, the range in the table above is our indicative Mumbai figure for iron scrap. Loha and lokhand are the same thing — iron — and most bhangar from homes, buildings and workshops falls under this rate.",
            "Where your lot sits within the range depends on its grade and how easy it is to collect:",
          ],
          list: [
            "Heavy iron (thick gates, cast iron machine parts, beams, tanks) sits towards the upper end",
            "Light iron (thin sheet, tins, thin sections) sits towards the lower end",
            "Rust, paint, cement or wood attached lowers the usable weight",
            "Larger, sorted lots with easy loading are valued better",
          ],
        },
        {
          heading: "Why the scrap rate for loha keeps changing",
          paragraphs: [
            "Iron scrap has no single exchange price in India. It follows what steel mills and foundries are paying, which rises and falls with construction and manufacturing demand. We update the indicative range regularly, and any quotation for your lot is valid for a limited time.",
            "For a firm figure, send photos of the iron, an approximate weight and your area on WhatsApp. It is weighed on a digital scale in front of you and paid for on the spot.",
          ],
          links: [
            { href: "/materials/steel-scrap", label: "MS steel and patra scrap" },
            { href: "/hi/iron-scrap", label: "लोहा स्क्रैप (हिंदी)" },
          ],
        },
      ],
      faqs: [
        {
          question: "What is the bhangar loha rate today in Mumbai?",
          answer:
            "The range in the table above is today's indicative figure for iron scrap in Mumbai, with the date it was last updated. The exact rate for your lot depends on whether it is heavy or light iron, how clean it is and how much there is — send photos on WhatsApp for a firm figure.",
        },
        {
          question: "Is the lokhand rate per kg the same for heavy and light iron?",
          answer:
            "No. Heavy iron such as thick gates, cast iron machine parts, beams and tanks is valued higher than light iron such as thin sheet, tins and thin sections. A mixed lot is valued on its mix, so keeping heavy and light iron apart can help.",
        },
      ],
    },
    relatedServices: ["bulk-scrap-buying", "factory-scrap-clearance", "construction-scrap-clearance"],
    scrapCategory: "iron",
    published: true,
  },
  {
    slug: "steel-scrap",
    name: "Steel Scrap",
    localAliases: ["Lokhand", "MS Scrap", "Patra", "TMT Bars"],
    summary: "Mild steel sections, sheets, TMT offcuts, pipes and fabrication scrap.",
    metaTitle: "Steel Scrap (Lokhand) — MS, TMT Bar Ends, Angles and Sheets",
    metaDescription:
      "Sell mild steel scrap: MS angles, channels, plates, sheet offcuts, TMT bars and pipes from fabrication and construction. Request a bulk quotation.",
    h1: "Steel scrap",
    intro: [
      "Mild steel (MS) scrap comes from fabrication shops, construction sites and factories: sheet offcuts, punching, angles, channels, beams, plates, TMT bar ends and pipes.",
      "Clean, segregated steel is easier to grade and process, so keeping steel separate from mixed waste on your site generally improves its value.",
    ],
    image: images.steelPipeStack,
    examples: [
      "MS angles, channels, beams and plates",
      "Sheet metal offcuts, punching and skeleton scrap",
      "TMT bar ends, rebar and binding wire",
      "MS and GI pipes, scaffolding and props",
      "Steel racking, shelving and almirahs",
    ],
    foundIn: ["Fabrication and engineering units", "Construction and redevelopment sites", "Warehouses replacing racking", "Factories clearing old structures"],
    bulkRequirements: [
      "Type of steel and approximate weight or bundle count",
      "Whether material is cut to size or in long lengths",
      "Whether it is mixed with other metals or debris",
      "Pickup location and vehicle access",
    ],
    valuationFactors: [
      "Thickness and grade (heavy sections versus light sheet)",
      "Cleanliness and segregation from other materials",
      "Coatings such as galvanising or paint",
      "Lot size and loading effort",
      "Current steel scrap market conditions",
    ],
    faqs: [
      {
        question: "Do you buy steel in long lengths?",
        answer: "Mention the lengths when you enquire. Long sections affect the vehicle and loading needed, so we plan collection around them.",
      },
      {
        question: "Is galvanised steel treated differently?",
        answer: "Galvanised and coated steel can be valued differently from plain mild steel. Tell us if your lot includes GI pipes, sheets or coated material.",
      },
    ],
    ratePage: {
      sections: [
        {
          heading: "Patra / MS sheet bhangar rate",
          paragraphs: [
            "Patra is the everyday word for steel sheet: MS sheet offcuts, old roofing and shed sheets, almirah and cupboard panels, tin partitions and punching skeleton from fabrication shops. It is sold as steel scrap, under the MS angles, sheets, TMT offcuts and pipes rate in the table above.",
            "Thin sheet is light scrap, so it usually sits towards the lower end of the range; thick plate and heavy sections sit towards the upper end. GI (galvanised) and painted patra can be valued differently from plain MS sheet, so mention it when you enquire.",
          ],
          list: [
            "Stack sheets flat or tie them in bundles — loose sheet is slow to load",
            "Keep GI and painted sheet apart from plain MS sheet",
            "Remove wood, plastic and rubber where it is quick and safe",
            "Note the approximate weight, or the number and size of sheets",
          ],
        },
      ],
      faqs: [],
    },
    relatedServices: ["construction-scrap-clearance", "industrial-scrap-buying", "bulk-scrap-buying"],
    scrapCategory: "steel",
    published: true,
  },
  {
    slug: "copper-scrap",
    name: "Copper Scrap",
    localAliases: ["Tamba", "Tamba Wire", "Copper Cable", "AC Copper Pipe"],
    summary: "Copper wire, cable, tubing, windings and busbars — one of the most valuable scrap metals.",
    metaTitle: "Copper (Tamba) Scrap Rate & Buyers in Mumbai — Wire & Cable",
    liveRate: {
      titles: [
        "Copper Scrap Rate Today in Mumbai ({range}/kg) – Wire, Cable, Tamba",
        "Copper Scrap Rate Today in Mumbai ({range}/kg) – Tamba",
        "Copper Scrap Rate Today in Mumbai ({range}/kg)",
      ],
      tableSlugs: ["copper-scrap", "cable-wire-scrap"],
    },
    metaDescription:
      "Sell copper (tamba) scrap in bulk in Mumbai: bare wire, insulated cable, AC tubing, motor windings and busbars. Send photos for today's quotation.",
    h1: "Copper scrap",
    intro: [
      "Copper is among the highest-value scrap metals, which makes grading important. Clean, bright copper wire is valued very differently from insulated cable, burnt wire or copper mixed with brass and steel.",
      "If you have copper in bulk — from electrical work, AC and refrigeration, motor rewinding or factory maintenance — share photos and an approximate weight so it can be graded and quoted properly.",
    ],
    image: images.copperWireScrap,
    examples: [
      "Bare bright copper wire",
      "Insulated copper cable and wiring",
      "Copper tubing from AC and refrigeration work",
      "Motor and transformer windings",
      "Busbars, strips and copper sheet",
    ],
    foundIn: ["Electrical contractors and panel builders", "AC and refrigeration service businesses", "Motor rewinding workshops", "Factories during maintenance or rewiring", "Building rewiring and renovation"],
    bulkRequirements: [
      "Type of copper (bare, insulated, tubing, windings)",
      "Approximate weight for each type if possible",
      "Whether copper is attached to steel, aluminium or other parts",
      "Clear photos showing the condition",
    ],
    valuationFactors: [
      "Purity: bare bright copper versus mixed or plated copper",
      "Insulation, solder, paint or attached fittings",
      "Burnt or oxidised condition",
      "Segregation from brass and other metals",
      "International copper market movement at the time of quotation",
    ],
    faqs: [
      {
        question: "Should I strip insulation from copper cable before selling?",
        answer: "Stripped copper is valued higher than insulated cable, but stripping takes time and equipment. Burning insulation is unsafe and illegal in many areas — never burn cable. We can quote for cable as it is.",
      },
      {
        question: "Why do copper quotations change from week to week?",
        answer: "Copper scrap rates follow international copper prices, which move frequently. Quotations are therefore valid for a limited period.",
      },
    ],
    relatedServices: ["bulk-scrap-buying", "industrial-scrap-buying", "office-scrap-clearance"],
    scrapCategory: "copper",
    published: true,
  },
  {
    slug: "aluminium-scrap",
    name: "Aluminium Scrap",
    localAliases: ["Hindalium", "Aluminium Patra", "Window Frame", "Extrusion"],
    summary: "Aluminium sections, sheets, castings, cans, wire and window frames.",
    metaTitle: "Aluminium (Hindalium) Scrap Buyers in Mumbai — Window Frames",
    metaDescription:
      "Sell aluminium scrap: window and partition sections, castings, sheets, utensils, cable and turnings. Share quantity and photos for a bulk quotation.",
    h1: "Aluminium scrap",
    intro: [
      "Aluminium scrap comes in many forms — extruded sections from windows and partitions, cast parts from engines and machines, sheet, foil, cable and machining turnings. Each form is graded differently.",
      "Office and shop clearances often contain a surprising amount of aluminium in partition frames, false-ceiling grids and display fixtures. Keeping it separate from steel increases its value.",
    ],
    image: images.aluminiumScrap,
    examples: [
      "Window, door and partition sections",
      "Aluminium castings and machine parts",
      "Sheet, plate and offcuts",
      "Aluminium cable and conductor",
      "Machining turnings and chips",
      "Utensils and household aluminium",
    ],
    foundIn: ["Offices and shops being refitted", "Fabrication and window-making units", "Automotive and engineering workshops", "Electrical utilities and contractors"],
    bulkRequirements: [
      "Form of aluminium (sections, castings, sheet, turnings)",
      "Approximate weight",
      "Whether glass, rubber, steel screws or other parts are attached",
      "Location and pickup access",
    ],
    valuationFactors: [
      "Alloy type and form",
      "Attachments such as glass, rubber gaskets, steel inserts or paint",
      "Oil and moisture content in turnings",
      "Quantity and segregation",
      "Aluminium market conditions at the time of quotation",
    ],
    faqs: [
      {
        question: "Do window frames need the glass removed?",
        answer: "Glass, rubber and steel fittings reduce the value of aluminium sections. Removing them helps, but we can also quote for frames as they are.",
      },
      {
        question: "Are aluminium turnings saleable?",
        answer: "Yes. Dry, clean turnings are valued better than oily or wet ones, and turnings should be kept separate from steel chips.",
      },
    ],
    relatedServices: ["shop-clearance", "office-scrap-clearance", "industrial-scrap-buying"],
    scrapCategory: "aluminium",
    published: true,
  },
  {
    slug: "brass-scrap",
    name: "Brass Scrap",
    localAliases: ["Pital", "Brass Fittings", "Pital Turnings"],
    summary: "Brass fittings, valves, taps, turnings and hardware from plumbing and manufacturing.",
    metaTitle: "Brass (Pital) Scrap Rate & Buyers in Mumbai — Taps & Valves",
    metaDescription:
      "Sell brass (pital) scrap in Mumbai: plumbing taps, valves, hardware, castings and turnings. Segregated pital gets top value — share photos for a quote.",
    h1: "Brass scrap",
    intro: [
      "Brass is a copper-zinc alloy found in plumbing fittings, valves, taps, locks, hardware, electrical terminals and decorative items. It is a valuable non-ferrous scrap, especially when clean and segregated.",
      "Manufacturers of brass components also generate turnings and rejects, which can be sold in bulk on a regular basis.",
    ],
    image: images.brassScrap,
    examples: [
      "Plumbing fittings, valves and taps",
      "Locks, hinges and door hardware",
      "Brass turnings and borings",
      "Electrical terminals and connectors",
      "Castings, utensils and decorative items",
    ],
    foundIn: ["Plumbing contractors and hardware traders", "Brass component manufacturers", "Building renovation and property clearance", "Electrical component units"],
    bulkRequirements: [
      "Type of brass items and approximate weight",
      "Whether items contain steel, plastic or rubber parts",
      "Whether turnings are dry or oily",
      "Photos of the lot",
    ],
    valuationFactors: [
      "Clean brass versus brass with attached steel or plastic",
      "Plated or painted surfaces",
      "Turnings condition (oil, moisture, mixing with other metals)",
      "Quantity and segregation",
      "Copper and zinc market movement",
    ],
    faqs: [
      {
        question: "How can I tell brass from copper?",
        answer: "Brass is yellow-gold while copper is reddish-brown. Neither is magnetic. If you are unsure, send photos and we will help identify the material.",
      },
      {
        question: "Do I need to remove plastic handles from taps and valves?",
        answer: "It helps, but it is not required. Attachments are taken into account in the quotation.",
      },
    ],
    relatedServices: ["industrial-scrap-buying", "bulk-scrap-buying", "property-clearance"],
    scrapCategory: "brass",
    published: true,
  },
  {
    slug: "stainless-steel-scrap",
    name: "Stainless Steel Scrap",
    summary: "Stainless sheets, pipes, kitchen equipment, tanks and process equipment.",
    metaTitle: "Stainless Steel Scrap Rate & Buyers in Mumbai — SS Sheets",
    metaDescription:
      "Sell stainless steel scrap: SS sheets, pipes, tanks, commercial kitchen equipment and process machinery. Grade affects value — share details for a quotation.",
    h1: "Stainless steel scrap",
    intro: [
      "Stainless steel is used wherever corrosion resistance matters: commercial kitchens, food and pharmaceutical processing, chemical plants, railings and fittings. Its scrap value depends heavily on grade, because grades differ in nickel and chromium content.",
      "If you know the grade (for example 304 or 316), mention it. If you do not, photos and a description of where the material came from help us assess it.",
    ],
    image: images.stainlessTubes,
    examples: [
      "SS sheets, plates and offcuts",
      "SS pipes, tubes and railings",
      "Commercial kitchen equipment and sinks",
      "Process tanks, vessels and pipelines",
      "SS turnings from machining",
    ],
    foundIn: ["Food, dairy and pharmaceutical plants", "Hotels, canteens and commercial kitchens", "Chemical and process industries", "Fabrication units"],
    bulkRequirements: [
      "Grade if known, or the original use of the material",
      "Approximate weight or equipment list",
      "Whether equipment needs dismantling",
      "Photos and pickup location",
    ],
    valuationFactors: [
      "Grade and alloy content",
      "Mixing with mild steel or other metals",
      "Attached motors, insulation or non-stainless parts",
      "Quantity in the lot",
      "Nickel and stainless market conditions",
    ],
    faqs: [
      {
        question: "Why does stainless steel grade matter?",
        answer: "Different grades contain different amounts of nickel, chromium and molybdenum, which affects their value as scrap. Higher-alloy grades are usually valued higher.",
      },
      {
        question: "Can you take a full commercial kitchen?",
        answer: "Share a list or photos of the equipment. Kitchen clearances often combine stainless steel, copper, aluminium and electrical scrap, which can be quoted together.",
      },
    ],
    relatedServices: ["industrial-scrap-buying", "factory-scrap-clearance", "commercial-scrap-collection"],
    scrapCategory: "stainless-steel",
    published: true,
  },
  {
    slug: "paper-scrap",
    name: "Raddi & Paper Scrap",
    localAliases: ["Raddi", "Raddiwala", "Akhbar", "Pustak", "Office Files"],
    summary: "Old files, office paper, newspapers, books and printing waste.",
    metaTitle: "Raddi & Paper Scrap Buyers in Mumbai — Newspaper, Books",
    metaDescription:
      "Sell paper raddi in bulk in Mumbai: old office files, records, newspapers, books and printing waste. Doorstep raddiwala pickup — request a quote.",
    h1: "Paper scrap",
    intro: [
      "Offices, schools, printers and publishers accumulate large quantities of paper: old files and records, printouts, books, newspapers and printing offcuts. Paper is recycled into new paper and board, and has value when it is dry and reasonably clean.",
      "For confidential records, plan how they will be destroyed before they leave your premises. Tell us about any confidentiality requirement when you enquire.",
    ],
    image: images.paperBales,
    examples: [
      "Old office files, records and printouts",
      "Newspapers and magazines",
      "Books and notebooks",
      "Printing press offcuts and waste",
      "Mixed office paper",
    ],
    foundIn: ["Offices and record rooms", "Schools, colleges and libraries", "Printing presses and publishers", "Homes clearing storerooms"],
    bulkRequirements: [
      "Type of paper and approximate weight or number of bundles or boxes",
      "Whether paper is dry",
      "Whether files contain plastic covers, binders or metal clips",
      "Any confidentiality requirements",
    ],
    valuationFactors: [
      "Paper type (white office paper, newspaper, mixed paper)",
      "Moisture and contamination",
      "Plastic, laminate and metal attachments",
      "Quantity",
      "Paper recycling market conditions",
    ],
    faqs: [
      {
        question: "Can you take confidential documents?",
        answer: "Paper is recycled, but confidential records may need certified shredding before disposal. Discuss your requirement with us before handover.",
      },
      {
        question: "Do I need to remove binders and plastic covers?",
        answer: "Removing plastic and metal improves the value of paper scrap, but we can quote for files as they are.",
      },
    ],
    relatedServices: ["office-scrap-clearance", "commercial-scrap-collection", "room-clearance"],
    scrapCategory: "paper",
    published: true,
  },
  {
    slug: "cardboard-scrap",
    name: "Carton & Cardboard Scrap",
    localAliases: ["Gatta", "Khokha", "Corrugated Boxes", "Pootha"],
    summary: "Corrugated cartons, boxes and packaging board from retail, warehousing and manufacturing.",
    metaTitle: "Carton & Gatta Scrap Buyers in Mumbai — Bulk Khokha Pickup",
    metaDescription:
      "Sell corrugated cardboard cartons (gatta / khokha) in bulk from Mumbai warehouses, shops and societies. Scheduled pickups — WhatsApp for a quotation.",
    h1: "Cardboard and carton scrap",
    intro: [
      "Corrugated cardboard is one of the highest-volume recyclable materials generated by warehouses, retail stores, e-commerce operations and factories. It is bulky, so regular collection matters as much as price.",
      "Flattened and dry cartons are easier to store, transport and value. If your business generates cartons every week, a scheduled pickup keeps your floor space clear.",
    ],
    image: images.cardboardScrap,
    examples: [
      "Corrugated cartons and shipping boxes",
      "Packaging board and partitions",
      "Paper cores and tubes",
      "Damaged or surplus printed cartons",
    ],
    foundIn: ["Warehouses and distribution centres", "Supermarkets, malls and retail stores", "Manufacturing units receiving packaged material", "E-commerce fulfilment operations"],
    bulkRequirements: [
      "Approximate weekly, monthly or one-time quantity",
      "Whether cartons are flattened or baled",
      "Storage conditions (covered and dry, or open)",
      "Loading access and preferred pickup times",
    ],
    valuationFactors: [
      "Dryness and cleanliness",
      "Mixing with plastic film, tape, thermocol or waste",
      "Flattened or baled versus loose",
      "Volume and frequency of collection",
      "Paper and board market conditions",
    ],
    faqs: [
      {
        question: "Do cartons have to be baled?",
        answer: "No. Flattened cartons are fine. Baled cardboard is easier to transport and may be valued better for large regular volumes.",
      },
      {
        question: "Is wet cardboard saleable?",
        answer: "Wet cardboard weighs more but its fibre is damaged, and it can rot in storage. Keep cartons covered and dry where possible.",
      },
    ],
    extraSections: [
      {
        heading: "Today's carton rate in Mumbai",
        paragraphs: [
          "Carton scrap is sold by weight, and dry, flat, sorted cartons fetch the best rate. Our guide shows today's indicative range, what lowers it and how to prepare a load before pickup.",
        ],
        links: [
          { href: "/blog/cardboard-scrap-price-per-kg-mumbai", label: "Cardboard scrap price per kg in Mumbai" },
          { href: "/scrap-rates/cardboard-scrap", label: "Cardboard rate table" },
        ],
      },
    ],
    relatedServices: ["commercial-scrap-collection", "warehouse-clearance", "godown-clearance"],
    scrapCategory: "cardboard",
    published: true,
  },
  {
    slug: "plastic-scrap",
    name: "Plastic Scrap",
    summary: "Plastic drums, crates, film, moulded parts, PET and industrial plastic waste.",
    metaTitle: "Plastic Scrap Rate & Buyers in Mumbai — Crates & Film",
    metaDescription:
      "Sell plastic scrap in bulk: HDPE drums, crates, stretch film, moulded parts, PET and industrial plastic rejects. Share the type and quantity for a quotation.",
    h1: "Plastic scrap",
    intro: [
      "Plastic scrap is valued by type. HDPE drums and crates, LDPE stretch film, PP moulded parts and PET bottles are recycled through different streams, so knowing what you have — or keeping types apart — makes a real difference.",
      "Industrial plastic waste such as moulding rejects, runners and purgings can also be sold in bulk, especially when it is clean and sorted by polymer.",
    ],
    image: images.plasticBottles,
    examples: [
      "HDPE drums, cans and containers",
      "Plastic crates, pallets and bins",
      "LDPE stretch film and packaging film",
      "Injection moulding rejects and runners",
      "PET bottles and containers",
    ],
    foundIn: ["Warehouses and logistics operations", "Plastic processing and moulding units", "Chemical and food industries (drums and containers)", "Retail and distribution"],
    bulkRequirements: [
      "Type of plastic, or what the items are",
      "Approximate weight or item count",
      "Previous contents of drums and containers",
      "Whether material is clean and sorted",
    ],
    valuationFactors: [
      "Polymer type (HDPE, LDPE, PP, PET and others)",
      "Cleanliness and residue",
      "Colour and sorting",
      "Quantity",
      "Recycled plastic demand at the time of quotation",
    ],
    faqs: [
      {
        question: "Can you take drums that held chemicals?",
        answer: "Containers that held hazardous chemicals are handled under separate rules. Tell us what the drums contained before we discuss collection.",
      },
      {
        question: "Is mixed plastic worth selling?",
        answer: "Mixed plastic has lower value than sorted plastic, but it can still be quoted. We can advise on simple sorting that improves value.",
      },
    ],
    relatedServices: ["commercial-scrap-collection", "warehouse-clearance", "industrial-scrap-buying"],
    scrapCategory: "plastic",
    published: true,
  },
  {
    slug: "e-waste",
    name: "E-Waste",
    summary: "Computers, IT equipment, electronics and electrical appliances — handled under India's e-waste rules.",
    metaTitle: "E-Waste Collection in Mumbai — Computers, IT and Electronics",
    metaDescription:
      "Have old computers, IT equipment or electronics to dispose of? Learn how e-waste is handled under India's E-Waste Rules and enquire with Shree Hanuman Mart.",
    h1: "E-waste: computers, IT equipment and electronics",
    intro: [
      "Old computers, laptops, servers, printers, UPS units, mobile phones and other electronics are classed as e-waste. In India, e-waste is governed by the E-Waste (Management) Rules, 2022, which require it to be channelled to registered recyclers or refurbishers rather than dismantled informally.",
      "Offices and factories often have e-waste mixed in with other scrap during a clearance. Tell us what electronic items you have, and we will be clear about what we can handle and what needs to go through a different channel.",
    ],
    image: images.eWaste,
    examples: [
      "Desktop computers, laptops and monitors",
      "Servers, networking equipment and UPS units",
      "Printers, copiers and scanners",
      "Mobile phones and accessories",
      "Electronic control panels and boards",
    ],
    foundIn: ["Offices replacing IT equipment", "Data rooms and server rooms", "Factories with old control systems", "Schools and institutions"],
    bulkRequirements: [
      "List of items and approximate counts",
      "Whether storage drives have been wiped or removed",
      "Whether your organisation needs disposal documentation",
      "Location and pickup access",
    ],
    valuationFactors: [
      "Type and age of equipment",
      "Working or non-working condition",
      "Quantity",
      "Compliance and documentation requirements",
    ],
    faqs: [
      {
        question: "What should we do about data on old computers?",
        answer: "Wipe or physically remove storage drives before handing over any computer, laptop, server or phone. Data security is the owner's responsibility before disposal.",
      },
      {
        question: "Can you provide e-waste disposal certificates?",
        answer: "Certificates depend on the recycler and its registration. Ask us before the handover and we will tell you what documentation is possible for your items.",
      },
    ],
    relatedServices: ["office-scrap-clearance", "commercial-scrap-collection", "property-clearance"],
    scrapCategory: "e-waste",
    regulatoryNote: eWasteNote,
    published: true,
  },
  {
    slug: "old-machinery",
    name: "Old Machinery",
    summary: "Disused, obsolete or non-working industrial machines, valued as equipment, parts or metal.",
    metaTitle: "Old Machinery Scrap Buyers in Mumbai — Disused Machines",
    metaDescription:
      "Sell old or non-working machinery: lathes, presses, compressors, generators, pumps and production machines. Share make, model and photos for a quotation.",
    h1: "Old machinery",
    intro: [
      "A machine that no longer earns its floor space still has value. Depending on its condition, it may be worth more as working equipment, as spare parts, or as cast iron, steel, copper and aluminium.",
      "Good information makes for an accurate quotation: the make, model, approximate year, whether it runs, whether it is still installed, and photos including the nameplate.",
    ],
    image: images.factoryMachinery,
    examples: [
      "Lathes, milling, drilling and grinding machines",
      "Power presses, shearing and bending machines",
      "Compressors, generators, pumps and motors",
      "Injection moulding and packaging machines",
      "Workshop equipment and tools",
    ],
    foundIn: ["Factories upgrading or closing lines", "Workshops closing down", "Industrial sheds being sold or leased", "Plant rooms and utility areas"],
    bulkRequirements: [
      "Make, model and approximate year",
      "Working condition",
      "Whether the machine is installed, bolted or on a foundation",
      "Approximate weight and access for lifting",
    ],
    valuationFactors: [
      "Working condition and demand for the machine type",
      "Metal content (cast iron body, copper windings, aluminium parts)",
      "Dismantling and lifting effort",
      "Completeness of the machine",
    ],
    faqs: [
      {
        question: "Will you buy a machine that has been lying unused for years?",
        answer: "Yes. Long-unused machines are often valued on metal content, but share details — some still have value as equipment or spares.",
      },
      {
        question: "Who disconnects the machine from power?",
        answer: "Disconnection from electricity, gas, water or air lines must be done by your own authorised electrician or contractor before removal.",
      },
    ],
    relatedServices: ["old-machinery-buying", "factory-scrap-clearance", "industrial-scrap-buying"],
    scrapCategory: "machinery",
    published: true,
  },
  {
    slug: "electrical-scrap",
    name: "Electrical Scrap",
    summary: "Motors, cables, panels, transformers, switchgear and electrical fittings.",
    metaTitle: "Electrical Scrap Buyers in Mumbai — Motors & Switchgear",
    metaDescription:
      "Sell electrical scrap: motors, cables, distribution panels, switchgear, transformers and fittings from factories and buildings. Request a bulk quotation.",
    h1: "Electrical scrap",
    intro: [
      "Electrical scrap combines several valuable metals: copper and aluminium in cables and windings, steel in panel enclosures and motor bodies, and brass in terminals and fittings.",
      "Rewiring projects, factory maintenance and building clearances produce electrical scrap in bulk. Tell us what you have and whether anything still works.",
    ],
    image: images.electricalScrap,
    examples: [
      "Electric motors and starters",
      "Power and control cables",
      "Distribution panels, enclosures and switchgear",
      "Transformers and stabilisers (oil content must be declared)",
      "Light fittings, conduits and cable trays",
    ],
    foundIn: ["Factory maintenance and plant upgrades", "Building rewiring", "Electrical contractors", "Commercial property clearances"],
    bulkRequirements: [
      "Type and approximate count or weight of items",
      "Whether any equipment contains oil",
      "Whether items are installed or already removed",
      "Photos and pickup location",
    ],
    valuationFactors: [
      "Copper and aluminium content",
      "Condition and whether items still work",
      "Oil, insulation and non-metal parts",
      "Quantity and segregation",
      "Non-ferrous metal market conditions",
    ],
    faqs: [
      {
        question: "Can you remove installed electrical panels?",
        answer: "Live installations must be isolated and disconnected by an authorised electrician first. Once safe, removal can be planned.",
      },
      {
        question: "Do you take oil-filled transformers?",
        answer: "Transformer oil needs proper handling. Declare oil-filled equipment when you enquire and we will confirm how it can be dealt with.",
      },
    ],
    relatedServices: ["factory-scrap-clearance", "industrial-scrap-buying", "property-clearance"],
    scrapCategory: "electrical",
    published: true,
  },
  {
    slug: "office-furniture",
    name: "Office Furniture",
    summary: "Workstations, chairs, steel almirahs, filing cabinets and conference furniture.",
    metaTitle: "Office Furniture Scrap Buyers in Mumbai — Workstations",
    metaDescription:
      "Sell or clear old office furniture: workstations, chairs, steel almirahs, filing cabinets, lockers and conference tables. Request an office clearance quotation.",
    h1: "Old office furniture",
    intro: [
      "Office furniture is often the bulk of an office clearance. Steel almirahs, filing cabinets, lockers and chair bases have scrap value by weight. Furniture in good condition may be worth more as reusable furniture.",
      "Particle-board and laminated furniture has little recyclable value, but it still has to leave the premises. A single quotation can cover both.",
    ],
    image: images.officeWorkstations,
    examples: [
      "Workstations and desks",
      "Office chairs",
      "Steel almirahs, filing cabinets and lockers",
      "Conference tables and storage units",
      "Partitions and aluminium frames",
    ],
    foundIn: ["Offices shifting or downsizing", "Co-working spaces refreshing furniture", "Banks, schools and institutions", "Commercial buildings between tenants"],
    bulkRequirements: [
      "Approximate count of each type of furniture",
      "Condition (usable or scrap)",
      "Floor, goods-lift availability and building loading rules",
      "Preferred removal dates",
    ],
    valuationFactors: [
      "Material (steel, aluminium, wood, particle board)",
      "Condition and reuse potential",
      "Quantity and uniformity",
      "Dismantling and carrying effort",
    ],
    faqs: [
      {
        question: "Do you buy furniture that is still in good condition?",
        answer: "Mention the condition and share photos. Usable furniture may be valued above its scrap weight.",
      },
      {
        question: "Can removal happen after office hours?",
        answer: "Many buildings restrict goods-lift use during office hours. Share your building's rules and we will plan around them.",
      },
    ],
    relatedServices: ["office-scrap-clearance", "shop-clearance", "property-clearance"],
    scrapCategory: "furniture",
    published: true,
  },
];

export const materials: Material[] = [...coreMaterials, ...itemMaterials];
