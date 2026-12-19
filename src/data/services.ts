import type { Service } from "@/types/catalog";
import { images } from "./images";

/**
 * Service catalogue. Every service listed here comes from the business brief.
 * TODO(owner): review each service and set `published: false` for anything
 * Shree Hanuman Mart cannot currently deliver. Unpublished services 404 and are
 * removed from navigation, internal links and the sitemap automatically.
 */
export const services: Service[] = [
  {
    slug: "home-scrap-pickup",
    name: "Home Scrap Pickup",
    group: "buying",
    summary: "Raddi, bhangar, old appliances, furniture and bottles picked up from your home — free on order.",
    metaTitle: "Home Scrap Pickup in Mumbai — Raddi, Bhangar, Old AC",
    metaDescription:
      "Sell raddi, bhangar, old ACs, fridges, furniture, batteries and bottles from home in Mumbai. Free pickup on order — tap what you have and send it on WhatsApp.",
    h1: "Scrap pickup from your home",
    intro: [
      "Old newspapers, cartons, a broken cooler, an old AC, a cupboard nobody uses, utensils, bottles, pipes left after repairs — most homes in Mumbai have a corner full of them. You do not need to carry anything anywhere or call different buyers for each item.",
      "Tell us what you have and where you live. We give you a price, come on the day that suits you, weigh everything in front of you and pay on the spot. Pickup from home is free on order.",
    ],
    image: images.packedRoom,
    audience: [
      "Families clearing a loft, storeroom, balcony or terrace",
      "Anyone replacing an AC, fridge, washing machine or inverter battery",
      "Homes being emptied before shifting, sale or redevelopment",
      "Senior citizens who cannot carry scrap to a shop",
      "Housing societies collecting from many flats (see society scrap drive)",
    ],
    accepts: [
      "Raddi: newspapers, magazines, books, notebooks and cartons",
      "Bhangar: iron, steel, copper, brass and aluminium items, pipes and utensils",
      "Old ACs, fridges, washing machines, coolers and other appliances",
      "Inverter, car and bike batteries",
      "Old furniture, wooden items and glass bottles",
      "Plastic items, buckets and containers",
    ],
    steps: [
      { title: "Tap what you have", body: "Choose the items on the form (or just send photos on WhatsApp) with your name and area." },
      { title: "Get a price", body: "We reply on the same chat with a price or a range, and fix a pickup time." },
      { title: "Pickup at your door", body: "We come to your home, carry the scrap down and weigh it in front of you." },
      { title: "Paid on the spot", body: "You are paid before we leave." },
    ],
    faqs: [
      {
        question: "Is there a minimum quantity for home pickup?",
        answer:
          "Between Lower Parel and Khar Road there is no fixed minimum. Further away, we collect loads worth ₹5,000 or more. If you have only a small amount, send a photo — we will tell you honestly whether a visit makes sense, or suggest combining it with your neighbours.",
      },
      {
        question: "Do I need to bring the scrap downstairs?",
        answer: "No. Tell us the floor and whether there is a lift, and the scrap is carried down from your flat.",
      },
      {
        question: "Can you take everything in one visit — raddi, AC and old furniture?",
        answer: "Yes. Mention all the items when you enquire so the right vehicle and enough people come in one trip.",
      },
    ],
    relatedServices: ["room-clearance", "property-clearance", "society-scrap-drive"],
    relatedMaterials: ["paper-scrap", "ac-appliance-scrap", "wooden-furniture", "battery-scrap"],
    form: "bulk",
    formDefaults: { businessType: "residential", scrapCategory: "paper" },
    published: true, // TODO(owner): review the steps (weighing in front of you, paid on the spot).
  },
  {
    slug: "bulk-scrap-buying",
    name: "Bulk Scrap Buying",
    canonicalPath: "/bulk-scrap",
    group: "buying",
    summary: "Sell accumulated scrap by the tonne or truckload — metal, paper, plastic and mixed loads.",
    metaTitle: "Bulk Scrap Buyers in Mumbai — By the Tonne or Truckload",
    metaDescription:
      "Sell accumulated metal, paper, plastic and mixed scrap in bulk. Share the material, quantity and pickup location and get a quotation from Shree Hanuman Mart.",
    h1: "Bulk scrap buying for businesses and large lots",
    intro: [
      "When scrap builds up in tonnes rather than kilos, selling it piece by piece to small buyers wastes time and usually means a lower overall return. Shree Hanuman Mart buys scrap in bulk, so a whole lot can be quoted, collected and settled as one transaction.",
      "Tell us what you have, roughly how much of it, and where it is. We review the details and photos, quote for the lot and plan collection on a date that suits your site.",
    ],
    image: images.scrapBaleLift,
    audience: [
      "Manufacturers with production offcuts, rejects and process scrap",
      "Warehouses and distributors holding damaged or dead stock",
      "Contractors with surplus steel, pipes and fittings after a project",
      "Businesses that have accumulated scrap over months or years",
      "Property owners with a large one-time lot to sell",
    ],
    accepts: [
      "Ferrous scrap: iron, mild steel, cast iron, structural sections",
      "Non-ferrous scrap: copper, aluminium, brass, stainless steel",
      "Paper, cardboard and packaging material",
      "Plastic drums, crates, film and moulded items",
      "Mixed loads containing several of the above",
    ],
    steps: [
      { title: "Share the lot", body: "Send the material type, approximate quantity, pickup location and PIN code. Photos help us quote accurately." },
      { title: "Review and quotation", body: "We review the details, ask any follow-up questions about grade or access, and send a quotation." },
      { title: "Collection", body: "Once you accept, we agree a pickup date and plan the vehicle and loading for your site." },
      { title: "Weighing and settlement", body: "Quantities are confirmed and payment is settled on the terms agreed in the quotation." },
    ],
    faqs: [
      {
        question: "What counts as a bulk scrap lot?",
        answer:
          "There is no fixed cut-off. As a guide, anything that needs a commercial vehicle to move — usually several hundred kilos and upwards — is worth listing as a bulk enquiry. If you are unsure, send the details and we will tell you.",
      },
      {
        question: "Do I need to separate different materials before selling?",
        answer:
          "Not always. Mixed loads can be quoted, but separating high-value metals like copper and brass from iron usually improves the overall value of the lot. We can advise on what is worth separating for your material.",
      },
      {
        question: "Can you give a price over the phone?",
        answer:
          "A firm figure depends on the grade, condition and quantity of the material, so we quote after seeing details or photos. Scrap rates move with metal markets, so quotations are valid for a limited period.",
      },
    ],
    relatedServices: ["industrial-scrap-buying", "commercial-scrap-collection", "factory-scrap-clearance"],
    relatedMaterials: ["iron-scrap", "copper-scrap", "aluminium-scrap", "cardboard-scrap"],
    form: "bulk",
    formDefaults: { scrapCategory: "mixed" },
    published: true,
  },
  {
    slug: "industrial-scrap-buying",
    name: "Industrial Scrap Buying",
    group: "buying",
    summary: "Process scrap, offcuts, turnings and rejects bought from manufacturing and industrial units.",
    metaTitle: "Industrial Scrap Buyers in Mumbai for Manufacturing Units",
    metaDescription:
      "Sell industrial scrap — offcuts, turnings, punching, rejected parts and process waste. Shree Hanuman Mart quotes for one-time lots and regular pickups.",
    h1: "Industrial scrap buying for manufacturing units",
    intro: [
      "Manufacturing generates scrap every day: sheet offcuts, machining turnings, punching, rejected components, damaged dies and worn tooling. Left unmanaged, it takes up floor space and its value is never fully realised.",
      "Shree Hanuman Mart buys industrial scrap from production units. We quote on the actual grade of your material — clean, segregated scrap is valued differently from mixed scrap — and can collect a single accumulated lot or set up a regular pickup.",
    ],
    image: images.metalParts,
    audience: [
      "Engineering, fabrication and machining units",
      "Automotive component and auto-ancillary manufacturers",
      "Electrical and electronics assembly units",
      "Packaging, printing and plastics processors",
      "Plant and maintenance teams disposing of worn equipment",
    ],
    accepts: [
      "Sheet metal offcuts, punching and skeleton scrap",
      "Machining turnings and borings (steel, brass, aluminium)",
      "Rejected or obsolete components and finished goods",
      "Worn tooling, dies, moulds and fixtures",
      "Used motors, cables, panels and electrical fittings",
      "Process packaging: drums, cartons, pallets and film",
    ],
    steps: [
      { title: "Tell us your scrap streams", body: "List each type of scrap your unit generates and the approximate monthly or accumulated quantity." },
      { title: "Grade assessment", body: "We review samples or photos to understand the grade, cleanliness and segregation of each stream." },
      { title: "Quotation", body: "You receive a quotation for the current lot, and terms for regular collection if you need it." },
      { title: "Scheduled collection", body: "Pickups are planned around your production and loading schedule." },
    ],
    faqs: [
      {
        question: "Do turnings and borings need to be dry?",
        answer:
          "Turnings with heavy coolant or oil content weigh more than the metal they contain, so they are valued lower. Draining or drying turnings before sale generally gives a better result. Tell us the condition when you enquire.",
      },
      {
        question: "Can you collect scrap regularly instead of in one lot?",
        answer:
          "Yes, we can discuss a regular schedule — weekly, fortnightly or monthly — based on how much scrap your unit generates. See our commercial scrap collection service for details.",
      },
      {
        question: "Can you provide documentation for our accounts?",
        answer:
          "Tell us what documentation your accounts or compliance team needs when you enquire, and we will confirm what we can provide for your transaction.",
      },
    ],
    relatedServices: ["factory-scrap-clearance", "commercial-scrap-collection", "old-machinery-buying"],
    relatedMaterials: ["steel-scrap", "brass-scrap", "aluminium-scrap", "stainless-steel-scrap"],
    form: "bulk",
    formDefaults: { businessType: "factory" },
    published: true,
  },
  {
    slug: "factory-scrap-clearance",
    name: "Factory Scrap Clearance",
    group: "clearance",
    summary: "Clearing accumulated scrap, disused machinery and dead stock from factories and industrial units.",
    metaTitle: "Factory Scrap Clearance — Clear Disused Plant and Stock",
    metaDescription:
      "Clear accumulated scrap, disused machinery, racks and dead stock from your factory. Plan a factory scrap clearance with Shree Hanuman Mart.",
    h1: "Factory scrap clearance",
    intro: [
      "Factories collect scrap in corners, yards and storerooms: retired machines, old racking, damaged raw material, obsolete finished goods and years of maintenance waste. A clearance turns that unused space back into working space and converts the material into value.",
      "Whether you are reorganising a shop floor, shifting premises or shutting down a line, we assess what is on site and quote for the clearance as one job.",
    ],
    image: images.factoryInterior,
    audience: [
      "Units relocating or consolidating to a new site",
      "Factories closing a production line or the entire plant",
      "Plants clearing yards and storerooms before an audit or expansion",
      "Owners selling or leasing out an industrial shed",
    ],
    accepts: [
      "Disused machinery and production equipment",
      "Structural steel, sheds, mezzanines and platforms (on discussion)",
      "Storage racks, bins, trolleys and pallets",
      "Obsolete raw material and finished goods",
      "Electrical panels, cabling and motors",
      "Packaging waste and general recyclable scrap",
    ],
    steps: [
      { title: "Site details", body: "Share the location, what needs clearing and any photos or a rough inventory." },
      { title: "Site assessment", body: "For larger clearances we may ask for a site visit to understand quantities, access and any dismantling required." },
      { title: "Quotation and plan", body: "You receive a quotation covering what we will take and how the clearance will be carried out." },
      { title: "Clearance", body: "The work is carried out on the agreed dates, coordinated with your site team." },
    ],
    faqs: [
      {
        question: "Can you clear machinery that is still bolted down?",
        answer:
          "Tell us which machines are still installed and whether they need disconnection or dismantling. We will confirm what is involved before quoting. Electrical disconnection should be done by your own electrician or authorised contractor.",
      },
      {
        question: "Can the clearance happen while the factory is running?",
        answer:
          "Often, yes. Let us know your production hours and loading bay availability so the clearance can be planned without disrupting work.",
      },
      {
        question: "What happens to items that are not scrap?",
        answer:
          "If some machines or equipment still work, mention it. Working equipment can sometimes be valued above its scrap weight. Items we cannot take will be identified before work starts.",
      },
    ],
    relatedServices: ["industrial-scrap-buying", "old-machinery-buying", "warehouse-clearance"],
    relatedMaterials: ["old-machinery", "iron-scrap", "electrical-scrap"],
    form: "property",
    published: true,
  },
  {
    slug: "warehouse-clearance",
    name: "Warehouse Clearance",
    group: "clearance",
    summary: "Clearing dead stock, damaged goods, racking and packaging from warehouses and distribution centres.",
    metaTitle: "Warehouse Clearance — Dead Stock, Racking and Packaging",
    metaDescription:
      "Clear dead stock, damaged goods, pallet racking and packaging from your warehouse. Get a warehouse clearance quotation from Shree Hanuman Mart.",
    h1: "Warehouse clearance",
    intro: [
      "Warehouse space is expensive. Damaged goods, expired packaging, obsolete stock and surplus racking quietly occupy bays that could be earning money.",
      "We clear warehouses partly or completely — from a few bays of dead stock to a full handover before your lease ends — and buy the recyclable material in the process.",
    ],
    image: images.warehouseAisle,
    audience: [
      "Warehouse operators freeing up bays for new inventory",
      "Distributors and traders with damaged or unsellable stock",
      "Businesses vacating a leased warehouse",
      "3PL and logistics providers closing a client account",
    ],
    accepts: [
      "Pallet racking, shelving and mezzanine storage (tell us if still assembled)",
      "Damaged, obsolete or returned stock (material-dependent)",
      "Corrugated cartons, stretch film and packaging",
      "Wooden and plastic pallets",
      "Material handling equipment: trolleys, cages, bins",
      "Office furniture and electricals from warehouse offices",
    ],
    steps: [
      { title: "Describe the warehouse", body: "Share the location, approximate area, and what needs clearing — photos of each bay are very helpful." },
      { title: "Quotation", body: "We quote for the clearance and the material we buy, and confirm what (if anything) needs separate handling." },
      { title: "Clearance schedule", body: "We agree dates that fit your dock availability and any lease deadline." },
      { title: "Handover", body: "The agreed areas are cleared and the material is removed from site." },
    ],
    faqs: [
      {
        question: "Can you clear a warehouse before our lease ends?",
        answer:
          "Yes — tell us your handover date when you enquire so we can plan backwards from it. The earlier we know, the easier it is to schedule.",
      },
      {
        question: "Do you take branded or packaged stock?",
        answer:
          "It depends on the product. Some brand owners require stock to be destroyed rather than resold. Let us know what the stock is and any conditions attached to it, and we will confirm how it can be handled.",
      },
      {
        question: "Is pallet racking valuable as scrap?",
        answer:
          "Steel racking is sold by weight as ferrous scrap. Racking in good condition may be worth more than scrap value. Share photos and the number of bays.",
      },
    ],
    relatedServices: ["godown-clearance", "bulk-scrap-buying", "commercial-scrap-collection"],
    relatedMaterials: ["cardboard-scrap", "plastic-scrap", "steel-scrap"],
    form: "property",
    formDefaults: { jobType: "godown" },
    published: true,
  },
  {
    slug: "godown-clearance",
    name: "Godown Clearance",
    group: "clearance",
    summary: "Emptying godowns and storerooms of old stock, cartons, scrap and unused material.",
    metaTitle: "Godown Clearance — Empty Old Stock and Scrap from Storerooms",
    metaDescription:
      "Empty your godown or storeroom of old stock, cartons, metal scrap and unused material. Request a godown clearance quotation from Shree Hanuman Mart.",
    h1: "Godown clearance",
    intro: [
      "Godowns tend to fill up slowly — leftover stock from a past season, old cartons, broken fixtures, retired equipment — until there is no room for anything new. Many owners only notice when they need the space back or want to rent it out.",
      "We clear godowns and storerooms of all sizes. Share what is inside and we will quote for what we buy and what it takes to empty the space.",
    ],
    image: images.godownStock,
    audience: [
      "Traders and wholesalers with old or slow-moving stock",
      "Shop owners using a separate godown for storage",
      "Owners who want to rent out or sell a godown",
      "Families clearing a godown after a business has closed",
    ],
    accepts: [
      "Old cartons, paper and packaging",
      "Metal racks, almirahs, trunks and fixtures",
      "Leftover or unsellable stock (material-dependent)",
      "Plastic crates, drums and containers",
      "Machines, electricals and tools",
    ],
    steps: [
      { title: "Share what is inside", body: "A quick walk-through video or a few photos of the godown is usually enough to start." },
      { title: "Quotation", body: "We quote for the material and the clearance, and point out anything we cannot take." },
      { title: "Clearance day", body: "We plan the vehicle and labour for the access available — lane width, floor level and loading point." },
    ],
    faqs: [
      {
        question: "The godown is in a narrow lane. Can you still collect?",
        answer:
          "Mention the access when you enquire — lane width, floor level and how far material must be carried. We plan the vehicle size around it.",
      },
      {
        question: "Do I need to sort the items before you come?",
        answer:
          "No. Sorting helps if you have high-value metals mixed in, but we can work with a godown as it is. Remove anything you intend to keep first.",
      },
    ],
    relatedServices: ["warehouse-clearance", "shop-clearance", "property-clearance"],
    relatedMaterials: ["cardboard-scrap", "iron-scrap", "plastic-scrap"],
    form: "property",
    formDefaults: { jobType: "godown" },
    published: true,
  },
  {
    slug: "office-scrap-clearance",
    name: "Office Scrap Clearance",
    group: "clearance",
    summary: "Removing old furniture, computers, files and fittings during office moves and refurbishments.",
    metaTitle: "Office Clearance in Mumbai — Vacate, Shift or Refit",
    metaDescription:
      "Vacating, shifting or refitting an office? We clear workstations, chairs, almirahs, ACs, electricals and old files, and buy the scrap. Request a quotation.",
    h1: "Office scrap clearance",
    intro: [
      "Office moves, downsizing and interior refits leave behind workstations, chairs, steel almirahs, old electricals and years of paper files. Most of it has a recyclable value, but it needs to be removed quickly and without disturbing the people still working there.",
      "We clear offices fully or floor by floor, buy the recyclable material and plan removal around building rules such as goods-lift timings and loading restrictions.",
    ],
    image: images.officeWorkstations,
    audience: [
      "Companies shifting or downsizing their office",
      "Facility and admin managers handling a refurbishment",
      "Landlords getting an office ready for a new tenant",
      "Co-working operators replacing furniture",
    ],
    accepts: [
      "Workstations, desks, chairs and conference tables",
      "Steel almirahs, filing cabinets and lockers",
      "Old paper files and records (see the FAQ on confidential documents)",
      "Air conditioners, UPS units and electrical fittings",
      "Computers and IT equipment (see the e-waste page)",
      "Partitions, false-ceiling grids and aluminium frames",
    ],
    steps: [
      { title: "Send an inventory or photos", body: "A rough list by floor, or photos of each area, helps us quote quickly." },
      { title: "Building requirements", body: "Tell us about goods-lift timings, loading points and any work permits your building needs." },
      { title: "Quotation", body: "We quote for the clearance and the material we buy." },
      { title: "Removal", body: "Removal is carried out on agreed dates, including after hours or weekends if your building requires it and we have agreed it in advance." },
    ],
    faqs: [
      {
        question: "Can you take confidential paper records?",
        answer:
          "Paper is recycled, but if your documents are confidential you may need certified shredding before they leave your premises. Tell us about any confidentiality requirements when you enquire so we can discuss what is appropriate.",
      },
      {
        question: "What about old computers and laptops?",
        answer:
          "IT equipment falls under India's e-waste rules. Please wipe or remove storage drives before handover, and read our e-waste page — we will tell you clearly what we can take and what must go to a registered recycler.",
      },
      {
        question: "Is old office furniture worth anything?",
        answer:
          "Steel furniture has scrap value by weight. Furniture in good condition may be worth more as reusable furniture. Particle-board furniture has little scrap value but still needs to be removed — we will include it in the quotation.",
      },
    ],
    relatedServices: ["shop-clearance", "office-dismantling", "property-clearance"],
    relatedMaterials: ["office-furniture", "e-waste", "paper-scrap"],
    highlights: ["Floor by floor", "After-hours if needed", "Scrap bought"],
    scope: [
      { area: "Furniture", items: ["Workstations, desks and chairs", "Conference tables and sofas", "Reception furniture"] },
      { area: "Storage", items: ["Steel almirahs and compactors", "Lockers and filing cabinets", "Racks and shelving"] },
      { area: "Paper", items: ["Old files and records", "Cartons and packing material", "Brochures and printed stock"] },
      { area: "Electricals", items: ["ACs, UPS units and batteries", "Fans, lights and extension boards", "Water coolers"] },
      { area: "IT equipment", items: ["Computers, monitors and printers", "Servers and networking gear", "Handled under the e-waste rules"] },
      { area: "Pantry", items: ["Fridge, microwave and dispensers", "Utensils and pantry racks", "Old appliances"] },
    ],
    prepare: [
      "Make a rough list of what goes, floor by floor",
      "Book the goods lift and tell us the loading point",
      "Wipe or remove the drives from computers",
      "Keep confidential files aside for shredding",
      "Mark everything that is moving to the new office",
    ],
    form: "property",
    formDefaults: { jobType: "office" },
    published: true,
  },
  {
    slug: "shop-clearance",
    name: "Shop Clearance",
    group: "clearance",
    summary: "Clearing fixtures, counters, racks and leftover stock when a shop closes, moves or renovates.",
    metaTitle: "Shop Clearance — Fixtures, Racks and Leftover Stock",
    metaDescription:
      "Closing, moving or renovating a shop? Clear counters, racks, display fixtures and leftover stock with Shree Hanuman Mart. Request a shop clearance quotation.",
    h1: "Shop clearance",
    intro: [
      "When a shop closes, changes hands or is renovated, the counters, racks, display units, signage and leftover stock all need to go — usually within a fixed handover date.",
      "We clear shops and showrooms and buy the recyclable material: metal racks, aluminium frames, glass-and-steel display units, electricals and packaging.",
    ],
    image: images.emptyCommercialFloor,
    audience: [
      "Shopkeepers closing or relocating a business",
      "Retail chains closing or refitting an outlet",
      "Landlords preparing a shop for a new tenant",
      "Showrooms replacing display fixtures",
    ],
    accepts: [
      "Metal racks, gondolas and shelving",
      "Counters, display units and aluminium frames",
      "Signage boards and lighting fixtures",
      "Leftover stock and packaging (material-dependent)",
      "Air conditioners, refrigerators and electricals",
    ],
    steps: [
      { title: "Share the shop details", body: "Location, size and photos of the fixtures and stock." },
      { title: "Quotation", body: "We quote for the material we buy and the clearance work." },
      { title: "Clearance", body: "We work to your handover date and any market or society rules on loading times." },
    ],
    faqs: [
      {
        question: "Can you clear the shop outside business hours?",
        answer:
          "Many markets restrict loading during peak hours. Tell us the rules for your area and we will plan accordingly.",
      },
      {
        question: "Will you remove fixtures that are fixed to the wall?",
        answer:
          "Let us know which fixtures are fixed and whether you need the walls left in a particular condition. We will confirm what is involved before quoting.",
      },
    ],
    relatedServices: ["office-scrap-clearance", "godown-clearance", "property-clearance"],
    relatedMaterials: ["aluminium-scrap", "iron-scrap", "electrical-scrap"],
    form: "property",
    published: true,
  },
  {
    slug: "room-clearance",
    name: "Room Clearance",
    group: "clearance",
    summary: "Clearing a single storeroom, terrace, garage or spare room of scrap and unwanted items.",
    metaTitle: "Room Clearance — Storerooms, Terraces and Spare Rooms",
    metaDescription:
      "Clear a storeroom, terrace, garage or spare room of old scrap, appliances, furniture and newspapers. Request a room clearance quotation from Shree Hanuman Mart.",
    h1: "Room clearance",
    intro: [
      "Most homes have one room that slowly becomes the store: old appliances, broken furniture, newspapers, cartons, pipes and fittings left after repairs. Clearing it yourself means many trips and many buyers.",
      "We clear single rooms, terraces, garages and storerooms in one visit and pay for the recyclable material. Tell us what is there and we will quote.",
    ],
    image: images.woodenFurniture,
    audience: [
      "Households clearing a storeroom, loft or terrace",
      "Families preparing a room for a new use or a tenant",
      "Housing societies clearing common storerooms",
      "Anyone with a room full of scrap after renovation work",
    ],
    accepts: [
      "Old newspapers, books and cartons",
      "Broken or unused furniture",
      "Appliances such as coolers, washing machines and refrigerators",
      "Iron, aluminium and copper items, pipes and fittings",
      "Plastic items and containers",
    ],
    steps: [
      { title: "Send photos", body: "A few photos of the room on WhatsApp are usually enough to quote." },
      { title: "Quotation", body: "We confirm what we buy and anything that needs separate handling." },
      { title: "Clearance visit", body: "We clear the room on the agreed date and settle for the material." },
    ],
    faqs: [
      {
        question: "Is a single room too small for you?",
        answer:
          "Tell us what is in the room. If it includes appliances, furniture or a good amount of metal or paper, it is usually worth a visit. We will be honest if the quantity is too small to collect.",
      },
      {
        question: "Can you take old mattresses and broken wooden furniture?",
        answer:
          "These have little or no recyclable value. Mention them when you enquire and we will confirm whether they can be included in the clearance.",
      },
    ],
    relatedServices: ["property-clearance", "godown-clearance", "bulk-scrap-buying"],
    relatedMaterials: ["paper-scrap", "iron-scrap", "e-waste"],
    form: "property",
    formDefaults: { jobType: "flat" },
    published: true,
  },
  {
    slug: "property-clearance",
    name: "Complete Property Clearance",
    group: "clearance",
    summary: "Emptying entire flats, houses and buildings before a sale, a new tenancy or redevelopment.",
    metaTitle: "Complete Property Clearance — Flats, Houses and Buildings",
    metaDescription:
      "Empty an entire flat, house or building before a sale, new tenancy or redevelopment. Shree Hanuman Mart quotes for complete property clearance.",
    h1: "Complete property clearance",
    intro: [
      "Clearing an entire property is a different job from selling a few items. Whether it is a flat being sold, an inherited house, a building going for redevelopment or premises being handed back to a landlord, everything inside has to be dealt with — and often to a deadline.",
      "We take on complete clearances: we assess the property, quote for what we buy and what we remove, and empty it on an agreed schedule.",
    ],
    image: images.clearedWarehouse,
    audience: [
      "Owners selling a flat or house",
      "Families clearing an inherited or long-vacant property",
      "Landlords between tenants",
      "Buildings vacating ahead of redevelopment",
      "Businesses handing back leased premises",
    ],
    accepts: [
      "Furniture, appliances and household items",
      "Metal fittings: grills, gates, pipes, water tanks",
      "Electrical wiring and fittings",
      "Paper, books and cartons",
      "Office or business contents in commercial properties",
    ],
    steps: [
      { title: "Tell us about the property", body: "Type, size, location and what needs to go. Photos of every room help." },
      { title: "Assessment", body: "For larger properties we may arrange a visit to understand quantities and access." },
      { title: "Quotation", body: "One quotation covering the clearance and the material we buy." },
      { title: "Clearance", body: "The property is cleared on the agreed dates and handed back to you." },
    ],
    faqs: [
      {
        question: "Do I need to be present during the clearance?",
        answer:
          "Someone authorised should be available at the start to confirm what is to be removed, and at the end to check the property. Discuss the arrangement with us when planning.",
      },
      {
        question: "Can you remove fixtures like grills and old water tanks?",
        answer:
          "Mention them in your enquiry. Removing fixed items depends on the fitting and the property rules; we will confirm before quoting.",
      },
      {
        question: "How long does a complete clearance take?",
        answer:
          "It depends on the size of the property, the amount of material and access. Most homes take a day or less; larger or commercial properties are planned over several days.",
      },
    ],
    relatedServices: ["redevelopment-clearance", "home-dismantling", "villa-bungalow-dismantling"],
    relatedMaterials: ["office-furniture", "iron-scrap", "electrical-scrap"],
    highlights: ["Whole property, one job", "Scrap bought", "Work to your deadline"],
    scope: [
      { area: "Furniture", items: ["Beds, sofas and wardrobes", "Tables, chairs and showcases", "Steel almirahs and racks"] },
      { area: "Kitchen", items: ["Utensils, vessels and gas stoves", "Fridge, mixer and appliances", "Containers and bottles"] },
      { area: "Appliances", items: ["ACs, coolers and washing machines", "TVs, inverters and batteries", "Fans and lights"] },
      { area: "Paper and books", items: ["Newspapers and raddi", "Old books and files", "Cartons"] },
      { area: "Metal fixtures", items: ["Grills and gates", "Pipes and water tanks", "Old wiring"] },
      { area: "Loft and storeroom", items: ["Trunks and suitcases", "Broken items and junk", "Everything left behind"] },
    ],
    prepare: [
      "Take out documents, valuables and keepsakes",
      "Tell us what stays in the property",
      "Check the society's timings and parking",
      "Arrange keys and someone to confirm at the start and end",
    ],
    form: "property",
    formDefaults: { jobType: "flat" },
    published: true,
  },
  {
    slug: "redevelopment-clearance",
    name: "Redevelopment Clearance",
    group: "clearance",
    summary: "Clearing a whole building before redevelopment: every flat, the shops and the common areas, windows and grills included.",
    metaTitle: "Society Redevelopment Clearance in Mumbai — Whole Building",
    metaDescription:
      "Society going for redevelopment? We clear every flat, shop and common area, take out windows and grills, and buy the scrap. Planned around each family's move-out.",
    h1: "Society redevelopment clearance in Mumbai",
    intro: [
      "When a Mumbai building goes for redevelopment, every family has to move out to a rented or transit flat by a fixed date. Most of what was collected over decades — old cupboards, beds, fridges, coolers, newspapers, utensils, loft cartons — does not fit in the new place, and the building has to be empty before the developer takes possession.",
      "We clear flats one by one as each family moves out, or several on the same day, buy whatever has recyclable value, and take the leftover household material out of the building. Old aluminium windows and MS grills can be removed across the building, glass included. The society can also hand over common-area items such as old grills, pump-room fittings, meter-room panels and terrace junk while members are still moving out.",
      "Our own labour does the work, on every floor. We clear what belongs to the members and the society; we do not do civil work or demolition.",
    ],
    image: images.packedRoom,
    audience: [
      "Families moving out of a flat that is going for redevelopment",
      "Society secretaries and committees planning the move-out of all members",
      "Builders and developers who need the building handed over empty",
      "Shop owners in the ground floor of a redevelopment building",
      "Landlords whose tenanted flat has to be handed over empty",
    ],
    accepts: [
      "Household furniture: steel cupboards, beds, sofas, tables, lofts",
      "Fridges, washing machines, coolers, ACs and geysers",
      "Newspapers, books, cartons and old files",
      "Old aluminium sliding windows and MS grills, removed across the building",
      "Iron and aluminium items: gates, water tanks and other fittings",
      "Kitchen utensils and copper, brass or aluminium vessels",
      "Society common-area scrap: pump and meter-room fittings, terrace scrap",
    ],
    steps: [
      { title: "Share the move-out dates", body: "Tell us the building name, the area, the number of flats and shops, and the date by which the building must be empty." },
      { title: "Photos of each flat", body: "Members can send photos on WhatsApp. For several flats, the society can send one combined list." },
      { title: "Quotation per flat", body: "Each flat gets its own quotation, so every family knows what their material is worth." },
      { title: "Clearance before handover", body: "Flats are cleared on the agreed days, and material is weighed in front of the owner." },
    ],
    faqs: [
      {
        question: "Can you clear the whole building, flat by flat?",
        answer:
          "Yes. Families rarely move out on the same day, so we clear each flat on its own move-out date, or several together when the society plans it. Shops and common areas can be done in the same job.",
      },
      {
        question: "Do you remove the old windows and grills across the building?",
        answer:
          "Yes. We remove old aluminium sliding windows and MS grills on all floors, take the glass away and pay for the metal by weight. See our old window removal page for details.",
      },
      {
        question: "Do you also take the building's demolition scrap?",
        answer:
          "Once the building is handed to the developer, the structural steel and debris usually belong to the developer or the demolition contractor. We deal with them directly for that — see our construction scrap clearance page. Before handover, we clear what belongs to the members and the society.",
      },
      {
        question: "Can many flats be cleared on the same day?",
        answer:
          "Yes, if the society plans it with us. Tell us how many flats are moving out and when, and we will plan the visits so that the lift, staircase and gate are not blocked for long.",
      },
      {
        question: "Is old furniture worth anything at the time of redevelopment?",
        answer:
          "Steel cupboards, metal beds and appliances have value by weight. Particle-board or broken wooden furniture has little or no scrap value, but it still has to go — mention it when you enquire and we will include it in the quotation.",
      },
    ],
    relatedServices: ["old-window-removal", "property-clearance", "society-scrap-drive", "construction-scrap-clearance"],
    highlights: ["Every flat, shop and common area", "Windows and grills too", "Own labour"],
    scope: [
      { area: "Flats", items: ["Furniture, lofts and cupboards", "Fridges, washing machines and ACs", "Raddi, utensils and leftover household items"] },
      { area: "Shops", items: ["Counters, racks and shelving", "Leftover stock and cartons", "Signboards and fittings"] },
      { area: "Common areas", items: ["Terrace and staircase junk", "Pump-room and meter-room fittings", "Old society storeroom items"] },
      { area: "Windows and grills", items: ["Aluminium sliding windows", "MS window and balcony grills", "Glass taken away"] },
    ],
    prepare: [
      "Share the list of flats and shops, with each family's move-out date if known",
      "Tell us the lift, staircase and gate timings the society allows",
      "Ask members to set aside what they are taking to the new flat",
    ],
    excluded: [
      "Demolition of the structure",
      "Breaking walls, floors or tiles",
      "Debris (malba) removal after civil work",
    ],
    committee: {
      title: "For society secretaries and builders",
      points: [
        "Send one combined list for the whole building: flats, shops and common areas.",
        "We plan the visits around each family's move-out date and the society's lift and gate timings.",
        "Every flat gets its own quotation, so each member knows what their material is worth.",
        "Windows and grills across the building can be removed in the same job.",
      ],
      ctaLabel: "Request a building visit",
    },
    relatedMaterials: ["wooden-furniture", "ac-appliance-scrap", "old-utensils"],
    form: "property",
    formDefaults: { jobType: "redevelopment" },
    published: true,
  },
  {
    slug: "hotel-dismantling",
    name: "Hotel Dismantling",
    group: "dismantling",
    summary: "Stripping out hotels, lodges and restaurants — rooms, kitchen, ACs, ceilings and fittings — when they close or renovate.",
    metaTitle: "Hotel & Restaurant Dismantling in Mumbai — Rooms to Kitchen",
    metaDescription:
      "Hotel, lodge or restaurant closing or renovating? Our own labour dismantles rooms, kitchen, ACs, false ceilings and fittings, removes the junk and buys the scrap.",
    h1: "Hotel and restaurant dismantling",
    intro: [
      "When a hotel, lodge or restaurant shuts down, changes owners or goes for a full renovation, everything inside has to come out: beds and wardrobes from every room, split and central AC units, the commercial kitchen, false ceilings, partitions, wiring, light fittings, doors, bathroom fittings and years of stored junk.",
      "We take the whole interior apart with our own labour, sort what is recyclable — steel, copper, aluminium, kitchen equipment, appliances — and take away the rest, so the owner gets back empty rooms on a date agreed in advance. We do not do civil work such as breaking walls or removing debris; the strip-out stops at the structure.",
    ],
    image: images.mumbaiHotelRoom,
    audience: [
      "Hotel and lodge owners closing or selling the property",
      "Restaurants and banquet halls shutting down or refitting",
      "New owners or lessees who want the old interior removed before their own work starts",
      "Interior contractors who need the old fit-out cleared first",
    ],
    accepts: [
      "Room furniture: beds, wardrobes, side tables, sofas and mirrors",
      "Split, window and central AC units, geysers and refrigerators",
      "Commercial kitchen: steel tables, burners, chimneys, hoods and sinks",
      "False ceilings, partitions, aluminium and glass sections",
      "Electrical wiring, cables, light fittings, panels and DG sets",
      "Doors, windows, grills, railings and bathroom fittings",
    ],
    steps: [
      { title: "Share the property details", body: "Number of rooms and floors, whether there is a kitchen or banquet area, the location and the date the property must be empty. Photos or a walk-through video on WhatsApp help." },
      { title: "Site visit if needed", body: "For a large hotel we may visit first, to see access, lift and loading space and plan the labour." },
      { title: "Choose how to settle", body: "We either pay you for the scrap, charge only for the dismantling labour, or adjust one against the other — whichever suits the job and you." },
      { title: "Dismantling and removal", body: "Our team strips the interior floor by floor, loads it out and leaves the rooms empty for handover." },
    ],
    faqs: [
      {
        question: "Do you break walls or remove debris as well?",
        answer:
          "No. We do not do civil work. We dismantle and remove everything fitted inside — furniture, ACs, kitchen, ceilings, partitions, wiring and fittings — and leave the structure as it is. If walls must be broken, that is for a civil contractor.",
      },
      {
        question: "Who pays whom in a hotel dismantling job?",
        answer:
          "It depends on how much recyclable material there is and how much work is involved. We offer three ways: we pay for the scrap, we charge only for labour, or the two are adjusted against each other. You will know which before work starts.",
      },
      {
        question: "Can you take the commercial kitchen equipment?",
        answer:
          "Yes. Stainless steel tables, sinks, hoods, burners and chimneys are dismantled and removed with the rest of the hotel. Gas connections must be closed and certified safe by your gas supplier before we start.",
      },
      {
        question: "Do you buy old hotel furniture, ACs and kitchen equipment?",
        answer:
          "Yes. Steel and stainless steel, copper, aluminium, ACs and appliances are valued and paid for, or set against the labour if you choose that option. Furniture in reusable condition can be worth more than its scrap weight — mention it when you send photos.",
      },
    ],
    relatedServices: ["office-dismantling", "property-clearance", "shop-clearance"],
    relatedMaterials: ["stainless-steel-scrap", "ac-appliance-scrap", "wooden-furniture"],
    highlights: ["Own labour", "Rooms, kitchen and ACs", "No civil work"],
    scope: [
      { area: "Guest rooms", items: ["Beds, headboards and wardrobes", "Side tables, mirrors and TV units", "Curtains, blinds and carpets", "Room ACs, fridges and kettles"] },
      { area: "Bathrooms", items: ["Geysers and exhaust fans", "Mirrors, mirror cabinets and accessories", "Taps, showers and bolted-on fittings"] },
      { area: "Kitchen and bar", items: ["Stainless steel tables, sinks and racks", "Burners, ranges, hoods and chimneys", "Exhaust ducting and fresh-air fans", "Refrigerators, deep freezers and bar counters"] },
      { area: "Restaurant and banquet", items: ["Tables, chairs and sofas", "Buffet counters and service stations", "Decorative lights and chandeliers", "Stage platforms and panelling"] },
      { area: "Services", items: ["Split, ductable and central AC units", "Copper piping and AC ducting", "Electrical panels, cabling and DG sets", "Lift machinery (on discussion)"] },
      { area: "Common areas", items: ["Reception counter and signage", "False ceilings and partitions", "Doors, grills and railings", "Lobby furniture and fittings"] },
    ],
    prepare: [
      "Close the gas lines and get them certified safe by your gas supplier",
      "Have your electrician isolate the power where wiring is coming out",
      "Tell the landlord or society and fix the working hours",
      "Move out or clearly tag everything you are keeping",
      "Share the lift, loading point and parking details",
    ],
    excluded: [
      "Civil work: breaking walls, floors, tiles or platforms",
      "Debris (malba) removal after civil work",
      "Fitting a new interior after the strip-out",
    ],
    form: "property",
    formDefaults: { jobType: "dismantling" },
    published: true,
  },
  {
    slug: "office-dismantling",
    name: "Office Dismantling",
    group: "dismantling",
    summary: "Taking apart workstations, partitions, false ceilings, cabling and ACs so an office can be handed back bare.",
    metaTitle: "Office Dismantling in Mumbai — Workstations & Cabins",
    metaDescription:
      "Lease ending or fresh fit-out? Our team dismantles workstations, cabins, partitions, false ceilings, cabling and ACs, removes everything and buys the scrap value.",
    h1: "Office dismantling",
    intro: [
      "Many leases say the office must be handed back bare: no cabins, no workstations, no false ceiling, no extra wiring. Moving the furniture out is the easy part; unscrewing modular workstations, opening glass and gypsum partitions, bringing down ceiling grids and pulling out cabling takes a team and a plan.",
      "Our own labour dismantles the fit-out, separates the aluminium, steel, copper cabling and appliances that have value, and takes away the rest. Work is planned around your building's goods-lift timings and permits, and we stop at the civil structure — no wall breaking.",
    ],
    image: images.officeCubicles,
    audience: [
      "Companies whose lease requires the premises to be returned bare",
      "Businesses moving to a new office and leaving the old fit-out behind",
      "Landlords stripping an old interior before re-letting",
      "Interior firms that need the old fit-out removed before a new one",
    ],
    accepts: [
      "Modular workstations, cabins, conference tables and chairs",
      "Glass, aluminium and gypsum partitions and doors",
      "False ceiling grids, tiles and light fittings",
      "Network and power cabling, raceways and electrical panels",
      "Split, cassette and ducted AC units, UPS and batteries",
      "Pantry fittings, storage, compactors and steel almirahs",
    ],
    steps: [
      { title: "Send the floor plan or photos", body: "Carpet area, number of cabins and workstations, and the date the keys must be returned." },
      { title: "Building rules", body: "Tell us the goods-lift slots, work permits and any after-hours rules. We plan the job inside them." },
      { title: "Choose how to settle", body: "We pay for the scrap, charge for labour only, or adjust one against the other — agreed before work starts." },
      { title: "Strip-out", body: "Our team dismantles and removes the fit-out and leaves the floor bare for handover." },
    ],
    faqs: [
      {
        question: "Our lease says 'bare shell'. Can you handle that?",
        answer:
          "We remove everything that was fitted in — workstations, partitions, ceilings, wiring, ACs and fittings. We do not do civil work, so any flooring that is cemented down or any wall that must be broken needs a civil contractor. Tell us the lease condition and we will say exactly what we will remove.",
      },
      {
        question: "What happens to our computers and files?",
        answer:
          "Wipe or remove hard drives before handover; IT equipment is handled under the e-waste rules (see our e-waste page). Confidential files may need certified shredding before they leave — tell us when you enquire.",
      },
      {
        question: "Can the work be done at night or on weekends?",
        answer:
          "If your building allows contractors only after office hours or at weekends, tell us in advance and we will plan the team for those slots.",
      },
      {
        question: "Is office dismantling the same as office demolition?",
        answer:
          "People often use both words for the same job. What we do is the interior part: taking out the fit-out — cabins, workstations, ceilings, partitions, cabling, ACs. Breaking walls, floors or slabs is civil demolition, which we do not do.",
      },
    ],
    relatedServices: ["office-scrap-clearance", "hotel-dismantling", "commercial-scrap-collection"],
    relatedMaterials: ["office-furniture", "aluminium-scrap", "cable-wire-scrap"],
    highlights: ["Own labour", "Bare-shell handover", "No civil work"],
    scope: [
      { area: "Work floor", items: ["Modular workstations and pedestals", "Chairs, storage units and lockers", "Carpet tiles laid loose"] },
      { area: "Cabins and meeting rooms", items: ["Glass, aluminium and gypsum partitions", "Cabin doors and frames", "Conference tables and boards"] },
      { area: "Ceiling and lighting", items: ["False ceiling grid and tiles", "Panel lights and diffusers", "Cable trays above the ceiling"] },
      { area: "Electrical and IT", items: ["Raceways, floor boxes and cabling", "Electrical panels and DBs", "UPS units, batteries and server racks"] },
      { area: "Air-conditioning", items: ["Split, cassette and ductable units", "Copper piping and drain lines", "Ducting and grilles"] },
      { area: "Pantry and reception", items: ["Pantry counters, sinks and appliances", "Reception desk and signage", "Steel almirahs and compactors"] },
    ],
    prepare: [
      "Get the handover condition (bare shell or as-is) from your landlord in writing",
      "Arrange the building work permit and goods-lift slots",
      "Wipe or remove the drives from computers",
      "Sort out confidential files before the team arrives",
      "Ask the building electrician to isolate the power",
    ],
    excluded: [
      "Civil work: breaking walls, floors, tiles or platforms",
      "Removing flooring that is cemented down",
      "Painting, repairs or the new fit-out",
    ],
    form: "property",
    formDefaults: { jobType: "dismantling" },
    published: true,
  },
  {
    slug: "home-dismantling",
    name: "Home Dismantling",
    group: "dismantling",
    summary: "Opening up old wardrobes, kitchens, lofts, grills and fittings in a flat before a sale, renovation or redevelopment.",
    metaTitle: "Home & Flat Dismantling in Mumbai — Before Renovation",
    metaDescription:
      "Renovating, selling or vacating a flat? We dismantle fitted wardrobes, old kitchens, lofts, grills, ACs and wiring with our own labour and clear out all the junk.",
    h1: "Home and flat dismantling",
    intro: [
      "Clearing a flat is more than carrying out loose furniture. Fitted wardrobes, loft doors, the old modular kitchen, window grills, ACs, geysers, fans, light fittings and old wiring are all fixed to the walls, and they have to come off before a renovation can start or before the flat is handed over.",
      "Our team opens and removes these fittings, takes out the junk that has collected over the years, and keeps whatever has value — iron, steel, aluminium, copper, appliances — to settle against the job. We leave the walls and flooring for your civil contractor; we do not break them.",
    ],
    image: images.mumbaiLivingRoom,
    audience: [
      "Owners starting a full renovation of an old flat",
      "Families selling or handing over a flat that must be emptied",
      "Members moving out ahead of building redevelopment",
      "Landlords stripping an old interior before new tenants",
    ],
    accepts: [
      "Fitted wardrobes, loft doors, beds and old furniture",
      "Kitchen cabinets, chimneys, sinks and taps",
      "Window and balcony grills, sliding windows and safety doors",
      "ACs, geysers, fans, light fittings and old wiring",
      "Bathroom fittings, water tanks and pipes",
      "All the loose junk: cartons, raddi, utensils, broken items",
    ],
    steps: [
      { title: "Photos of each room", body: "Send them on WhatsApp with the area and the date the flat must be ready." },
      { title: "What stays, what goes", body: "Mark the things you want to keep. Everything else is dismantled and removed." },
      { title: "Choose how to settle", body: "We pay for the scrap, charge only for labour, or adjust one against the other." },
      { title: "Dismantling day", body: "Our team does the work on the agreed date and the metal is weighed in front of you." },
    ],
    faqs: [
      {
        question: "Will you break the kitchen platform or bathroom tiles?",
        answer:
          "No, that is civil work and we do not do it. We remove the fittings — cabinets, chimney, sink, taps, geyser — and leave the platform, tiles and walls for your civil contractor.",
      },
      {
        question: "Our building has no lift. Is that a problem?",
        answer:
          "No. Our labour carries the material down the stairs. Mention the floor and the staircase width when you enquire, so we send enough people.",
      },
      {
        question: "Do you take the junk that has no value?",
        answer:
          "Yes, the whole flat is cleared, not only the valuable items. Material with no scrap value is taken away as part of the job, and it is accounted for in the settlement.",
      },
    ],
    relatedServices: ["property-clearance", "old-window-removal", "villa-bungalow-dismantling"],
    relatedMaterials: ["wooden-furniture", "iron-scrap", "ac-appliance-scrap"],
    highlights: ["Own labour", "Every room and the loft", "No civil work"],
    scope: [
      { area: "Bedrooms", items: ["Fitted wardrobes and loft doors", "Beds, dressing units and side tables", "Fans, lights and wall fittings"] },
      { area: "Kitchen", items: ["Cabinets, shutters and trolleys", "Chimney, hob, sink and taps", "Old fridge, mixer and utensils (the platform stays)"] },
      { area: "Living and dining", items: ["TV units, showcases and sofas", "False ceiling and light fittings", "Curtain rods, blinds and mirrors"] },
      { area: "Bathrooms", items: ["Geyser and exhaust fan", "Mirror cabinets and accessories", "Taps and bolted-on fittings"] },
      { area: "Windows and balcony", items: ["MS window & box grills", "Domal & sliding aluminium windows", "Safety doors and balcony grills"] },
      { area: "Loft and storeroom", items: ["Old suitcases, trunks and cartons", "Raddi, books and utensils", "Broken appliances and everything else"] },
    ],
    prepare: [
      "Take out documents, jewellery and anything you are keeping",
      "Check the society's allowed working hours",
      "Book the lift, or tell us the floor if there is none",
      "Ask your electrician to switch off the mains if wiring is coming out",
      "Tell us what your renovation contractor wants to reuse",
    ],
    excluded: [
      "Civil work: breaking walls, floors, tiles or platforms",
      "Debris (malba) removal after civil work",
      "New carpentry, fitting or painting",
    ],
    form: "property",
    formDefaults: { jobType: "dismantling" },
    published: true,
  },
  {
    slug: "villa-bungalow-dismantling",
    name: "Villa & Bungalow Dismantling",
    group: "dismantling",
    summary: "Stripping old bungalows and villas — gates, grills, fittings, wiring and furniture — before rebuilding or sale.",
    metaTitle: "Bungalow & Villa Dismantling in Mumbai — Gates, Grills",
    metaDescription:
      "Old bungalow or villa to rebuild or sell? We dismantle gates, grills, fittings, wiring, ACs and furniture on every floor and in the compound, and buy the scrap.",
    h1: "Villa and bungalow dismantling",
    intro: [
      "An old bungalow or villa holds far more than a flat: several floors of furniture, heavy iron gates and compound grills, staircase railings, water tanks and pumps, garden fixtures, servant quarters, garages and decades of stored material. Before the owner can rebuild, sell or hand it to a developer, all of it has to come out.",
      "We dismantle the property floor by floor and the compound with it, keep the iron, steel, copper, brass and aluminium aside for valuation, and take away the rest of the contents. The building structure itself is left untouched — we do not do civil work or demolition.",
    ],
    image: images.heritageBungalow,
    audience: [
      "Families rebuilding an old bungalow",
      "Owners selling a villa or bungalow empty",
      "Heirs clearing an inherited bungalow",
      "Owners handing a bungalow plot to a developer",
    ],
    accepts: [
      "Main gates, compound grills, railings and window grills",
      "Water tanks, pumps, pipes and old motor sets",
      "Furniture and appliances from every floor and the servant quarters",
      "Wiring, panels, light fittings, ACs and geysers",
      "Doors, windows and staircase railings",
      "Garage and storeroom contents",
    ],
    steps: [
      { title: "Tell us about the property", body: "Location, number of floors, compound size, and what must be kept. A walk-through video on WhatsApp is ideal." },
      { title: "Site visit if needed", body: "For a large property we may visit first, to plan vehicle access, the labour needed and the number of days." },
      { title: "Choose how to settle", body: "We pay for the scrap, charge only for labour, or adjust one against the other — decided before work starts." },
      { title: "Dismantling", body: "Our team clears the property floor by floor and the compound last, on the agreed dates." },
    ],
    faqs: [
      {
        question: "Do you demolish the bungalow?",
        answer:
          "No. We dismantle and remove everything fitted inside and around it — gates, grills, fittings, wiring, furniture — but we do not do demolition or civil work. The structure is left for the demolition contractor.",
      },
      {
        question: "Are old iron gates and grills worth something?",
        answer:
          "Yes. Heavy iron gates, grills and railings are valued by weight and are often a large part of the scrap in a bungalow. The metal is weighed in front of you.",
      },
      {
        question: "Can family members keep some things back?",
        answer:
          "Of course. Mark or move aside anything you want to keep before the dismantling day; we only remove what you have agreed to.",
      },
    ],
    relatedServices: ["home-dismantling", "property-clearance", "construction-scrap-clearance"],
    relatedMaterials: ["iron-scrap", "brass-scrap", "wooden-furniture"],
    highlights: ["Own labour", "Every floor and the compound", "No demolition"],
    scope: [
      { area: "Every floor", items: ["Furniture, beds and wardrobes", "Appliances, ACs and geysers", "Fans, lights and fittings"] },
      { area: "Compound", items: ["Main gate and compound grills", "Sheds, canopies and garden fixtures", "Junk lying around the compound"] },
      { area: "Water and plumbing", items: ["Water tanks and pumps", "Motors, GI and copper pipes", "Bathroom and kitchen fittings"] },
      { area: "Electrical", items: ["Wiring and panels (after disconnection)", "Meter-board fittings and switchgear", "Inverters and batteries"] },
      { area: "Doors, windows and railings", items: ["Wooden and iron doors", "Windows and window grills", "Staircase railings"] },
      { area: "Garage, servant quarters and stores", items: ["Stored furniture and trunks", "Tools, drums and old machines", "Decades of raddi and junk"] },
    ],
    prepare: [
      "Get electricity and water disconnected where fittings are coming out",
      "Let the family take out keepsakes first",
      "Check that a vehicle can reach the gate",
      "Inform neighbours or the society if needed",
      "Arrange who will hand over the keys",
    ],
    excluded: [
      "Demolition of the structure",
      "Civil work: breaking walls, floors, tiles or platforms",
      "Debris (malba) removal after civil work",
    ],
    form: "property",
    formDefaults: { jobType: "dismantling" },
    published: true,
  },
  {
    slug: "old-window-removal",
    name: "Old Window Removal & Used Windows",
    group: "dismantling",
    summary: "Removing old aluminium sliding & Domal windows and MS box grills, buying the metal, and supplying new or second-hand windows.",
    metaTitle: "Old Window Removal & Aluminium Window Scrap in Mumbai",
    metaDescription:
      "Old aluminium sliding windows, Domal frames and MS box grills removed on any floor in Mumbai. Metal paid by weight; new & second-hand windows also supplied.",
    h1: "Old window & box grill removal in Mumbai",
    // Facts on this page come from the owner's answers of 8 Dec 2026.
    intro: [
      "When a flat, office or whole building upgrades to new windows, the old ones have to come out first: regular or Domal aluminium sliding windows, mosquito net shutters, and MS box or balcony grills. This happens during flat renovation, shop refits, or building redevelopment.",
      "Our team removes them on any floor, including high floors, and takes everything away, glass included. Where the opening has to be ready for a new window, we take out the full frame cleanly and pay for the metal weighed on a digital scale. Want new 2-track / 3-track Domal windows with mosquito net or ready second-hand aluminium windows too? Visit our Mahim windows page to combine removal and installation in one bill.",
    ],
    // Placeholder until the owner's own window-removal photos arrive (public/images/real/).
    image: images.metalParts,
    audience: [
      "Flat owners replacing old windows during renovation",
      "Housing societies changing windows or grills across a building, or clearing before redevelopment",
      "Builders and contractors who need old windows and grills taken out",
      "Offices and shops being renovated or handed back",
      "Anyone looking for second-hand aluminium sliding windows or new Domal windows",
    ],
    accepts: [
      "Aluminium sliding & Domal windows: shutters, tracks and mosquito net frames",
      "MS grills: window grills, box grills and safety grills",
      "Balcony grills",
      "The window glass, taken away with the frames",
    ],
    steps: [
      { title: "Send photos", body: "Photos of the windows and grills, how many there are, the floor and whether there is a lift." },
      { title: "Get a price", body: "We tell you what we pay for the metal. The amount depends on the material and the quantity." },
      { title: "Removal", body: "Our team takes out the windows and grills, with the full frame where the opening must be ready for a new window, and carries everything down." },
      { title: "Weighed and paid", body: "The metal is weighed in front of you and paid on the spot." },
    ],
    faqs: [
      {
        question: "Which windows do you remove?",
        answer:
          "Aluminium sliding windows and MS grills: window grills, box grills, safety grills and balcony grills. Send photos and the number of windows on WhatsApp.",
      },
      {
        question: "Do you pay for old aluminium windows and grills?",
        answer:
          "Yes. We pay you for the metal. The amount depends on the material and the quantity. Everything is weighed in front of you and paid on the spot.",
      },
      {
        question: "Do you take out the full frame?",
        answer:
          "Yes, when you need it. If the opening has to be ready for a new window, we remove the full frame, the way window-replacement teams do. Tell us what you need when you send photos.",
      },
      {
        question: "Do you do plaster or patch work after removal?",
        answer:
          "No. We remove the windows and grills and take them away. Any plaster or patch work after that needs a mason. We do not do civil work.",
      },
      {
        question: "What happens to the glass?",
        answer: "We take the glass away too, along with the frames. You do not have to dispose of it.",
      },
      {
        question: "Do you work on high floors?",
        answer: "Yes. We work on all floors, including high floors. Tell us the floor and whether there is a lift.",
      },
      {
        question: "Is there a minimum job size?",
        answer:
          "Inside our core area, Lower Parel to Khar Road, there is no minimum. Outside the core area, we take jobs with loads worth ₹5,000 or more. We usually remove everything in one visit, and one team usually finishes a full flat's windows in a day.",
      },
      {
        question: "Do you sell new or second-hand aluminium windows?",
        answer:
          "Yes. Windows recovered intact are kept aside as second-hand aluminium windows, and we also custom-make new 2-track and 3-track Domal section windows with mosquito net (jali) shutters. Send your width × height on WhatsApp to check ready stock or book a site measurement.",
      },
    ],
    relatedServices: ["redevelopment-clearance", "home-dismantling", "property-clearance"],
    relatedMaterials: ["aluminium-scrap", "iron-scrap", "steel-scrap"],
    highlights: ["Any floor, glass taken too", "Metal paid on the spot", "No minimum, Lower Parel to Khar"],
    scope: [
      { area: "Aluminium sliding windows", items: ["Sliding shutters", "Frames and tracks", "Full frame out, when the opening must be ready for a new window"] },
      { area: "MS grills", items: ["Window grills", "Box grills", "Safety grills"] },
      { area: "Balcony", items: ["Balcony grills"] },
      { area: "Glass", items: ["Removed with the frames", "Taken away, nothing left for you to dispose of"] },
    ],
    prepare: [
      "Fix the date with your fabricator, so the openings are not left empty for long",
      "Get the society's permission for work on the outside",
      "Move furniture away from the windows",
      "Tell us which windows you want taken out intact",
    ],
    excluded: [
      "Fitting the new windows",
      "Plaster, patching or painting after removal",
      "Civil work of any kind",
    ],
    // Owner, 8 Dec 2026: for windows we pay for the metal, so the "labour charge" options do not apply.
    hideSettlement: true,
    form: "property",
    formDefaults: { jobType: "window-removal" },
    published: true,
  },
  {
    slug: "old-machinery-buying",
    name: "Old Machinery Buying",
    group: "buying",
    summary: "Buying disused, obsolete and non-working machines, either as equipment or as scrap.",
    metaTitle: "Old Machinery Buyers — Sell Disused Industrial Machines",
    metaDescription:
      "Sell old, disused or non-working industrial machinery — lathes, presses, compressors, generators and more. Share details and photos for a quotation.",
    h1: "Old machinery buying",
    intro: [
      "Old machines occupy valuable floor space long after they stop being useful. Whether a machine still runs or has not moved in years, it has value — as working equipment, as spare parts, or as metal.",
      "We buy disused machinery from factories, workshops and commercial sites. The more you can tell us about a machine — make, model, age, condition and weight — the more accurately we can quote.",
    ],
    image: images.factoryMachinery,
    audience: [
      "Factories replacing or upgrading equipment",
      "Workshops closing down or downsizing",
      "Plants clearing machines left from discontinued product lines",
      "Owners of industrial property with machines left on site",
    ],
    accepts: [
      "Lathes, milling, drilling and grinding machines",
      "Presses, shearing and bending machines",
      "Compressors, generators, pumps and motors",
      "Injection moulding and packaging machines",
      "Boilers, tanks and process equipment (on discussion)",
      "Workshop tools and fixtures",
    ],
    steps: [
      { title: "Share machine details", body: "Make, model, approximate age, working condition and photos including the nameplate." },
      { title: "Valuation", body: "We assess whether the machine is best valued as working equipment, parts or scrap." },
      { title: "Quotation", body: "You receive a quotation, including what is needed to dismantle and lift the machine." },
      { title: "Removal", body: "Removal is planned around foundation bolts, access and lifting needs." },
    ],
    faqs: [
      {
        question: "Do you buy machines that do not work?",
        answer:
          "Yes. Non-working machines are usually valued on their metal content, but some may have value as spares. Tell us what is wrong with the machine if you know.",
      },
      {
        question: "What information helps you value a machine?",
        answer:
          "Clear photos of the whole machine and its nameplate, the make and model, approximate year, whether it runs, and whether it is still installed. Approximate weight is helpful if known.",
      },
      {
        question: "Who handles disconnection from power and utilities?",
        answer:
          "Electrical, gas and water disconnection should be done by your own authorised electrician or contractor before removal. We will plan the lifting and removal once it is safe to do so.",
      },
    ],
    relatedServices: ["factory-scrap-clearance", "industrial-scrap-buying", "bulk-scrap-buying"],
    relatedMaterials: ["old-machinery", "iron-scrap", "electrical-scrap"],
    form: "bulk",
    formDefaults: { scrapCategory: "machinery", businessType: "factory" },
    published: true,
  },
  {
    slug: "construction-scrap-clearance",
    name: "Construction Scrap Clearance",
    group: "clearance",
    summary: "Buying recyclable steel, pipes, fittings and frames from construction, renovation and demolition sites.",
    metaTitle: "Construction and Demolition Scrap — Steel, Pipes, Fittings",
    metaDescription:
      "Sell recyclable scrap from construction, renovation and demolition — rebar, MS sections, pipes, shuttering, wiring and aluminium frames. Get a quotation.",
    h1: "Construction and renovation scrap clearance",
    intro: [
      "Construction, renovation and demolition projects generate recyclable metal alongside the debris: surplus and cut rebar, MS sections, scaffolding, pipes, old window frames, grills and electrical wiring.",
      "We buy the recyclable scrap from sites. Please note that we deal in recyclable materials such as metal — concrete, brick and mixed debris are construction and demolition waste and are handled under separate rules.",
    ],
    image: images.steelPipeStack,
    audience: [
      "Building and civil contractors",
      "Interior and renovation contractors",
      "Demolition contractors and redevelopment projects",
      "Property owners after renovation work",
    ],
    accepts: [
      "TMT bars, rebar offcuts and binding wire",
      "MS angles, channels, beams and plates",
      "GI and MS pipes, scaffolding and props",
      "Old grills, gates, shutters and window frames",
      "Aluminium sections and doors",
      "Electrical wiring and cable",
    ],
    steps: [
      { title: "Share site details", body: "Site location, the scrap available and photos. Mention if material will be generated in phases." },
      { title: "Quotation", body: "We quote for the scrap and agree how it will be collected — one lot or in stages." },
      { title: "Collection", body: "Pickups are coordinated with your site supervisor and vehicle access rules." },
    ],
    faqs: [
      {
        question: "Do you remove concrete and brick debris?",
        answer:
          "No. Concrete, brick and mixed debris are construction and demolition waste, which is handled under separate rules and usually through your local authority's designated facilities. We buy the recyclable scrap such as metal.",
      },
      {
        question: "Can you collect from a site in stages?",
        answer:
          "Yes, for larger projects scrap can be collected in phases as it is generated. Discuss the schedule when you enquire.",
      },
    ],
    relatedServices: ["bulk-scrap-buying", "property-clearance", "factory-scrap-clearance"],
    relatedMaterials: ["steel-scrap", "iron-scrap", "aluminium-scrap"],
    form: "bulk",
    formDefaults: { businessType: "contractor", scrapCategory: "steel" },
    published: true,
  },
  {
    slug: "commercial-scrap-collection",
    name: "Commercial Scrap Collection",
    group: "buying",
    summary: "Scheduled, recurring scrap pickups for businesses that generate scrap every week or month.",
    metaTitle: "Commercial Scrap Collection — Scheduled Recurring Pickups",
    metaDescription:
      "Set up recurring scrap pickups for your business — cartons, plastic, metal and mixed recyclables collected on a fixed schedule. Enquire with Shree Hanuman Mart.",
    h1: "Commercial scrap collection on a schedule",
    intro: [
      "Some businesses produce scrap every week: retail stores and supermarkets with cartons, factories with offcuts, hotels and hospitals with packaging, offices with paper. Dealing with it ad hoc wastes time and storage space.",
      "A scheduled collection keeps scrap moving off your premises. We agree the materials, the frequency and the basis of payment, and collect on the agreed days.",
    ],
    image: images.cardboardScrap,
    audience: [
      "Retail stores, supermarkets and malls",
      "Factories and workshops with steady scrap output",
      "Hotels, hospitals and institutions",
      "Offices and business parks",
      "E-commerce and distribution warehouses",
    ],
    accepts: [
      "Corrugated cartons and paper",
      "Plastic film, crates and containers",
      "Metal offcuts and process scrap",
      "Pallets and packaging material",
    ],
    steps: [
      { title: "Describe your scrap output", body: "Materials, approximate weekly or monthly quantity and current storage arrangement." },
      { title: "Agree terms", body: "We propose a collection frequency and the basis for valuing each pickup." },
      { title: "Regular pickups", body: "Collection happens on the agreed schedule, with each pickup weighed and settled as agreed." },
    ],
    faqs: [
      {
        question: "What is the minimum quantity for regular collection?",
        answer:
          "It depends on the material and your location. Share your approximate monthly output and we will suggest a frequency that makes sense.",
      },
      {
        question: "Can we change the schedule later?",
        answer:
          "Yes. Output changes with seasons and business volume, and the schedule can be revisited as needed.",
      },
    ],
    relatedServices: ["bulk-scrap-buying", "industrial-scrap-buying", "warehouse-clearance"],
    relatedMaterials: ["cardboard-scrap", "plastic-scrap", "paper-scrap"],
    form: "bulk",
    formDefaults: { scrapCategory: "cardboard" },
    published: true,
  },
  {
    slug: "society-scrap-drive",
    name: "Housing Society Scrap Drive",
    group: "buying",
    summary: "One collection day for a whole housing society — raddi, bhangar, old appliances and furniture from many flats at once.",
    metaTitle: "Housing Society Scrap Drive — Raddi & Bhangar Collection Day",
    metaDescription:
      "Organise a scrap collection day for your housing society. Residents sell raddi, metal, old appliances and furniture in one drive, weighed flat by flat.",
    h1: "Scrap drive for housing societies",
    intro: [
      "In most housing societies every flat has some raddi, old metal, broken appliances or furniture waiting to go — and every resident deals with it separately. A society scrap drive brings it all together: one announced day, one collection point, and every resident sells their scrap in one go.",
      "The society committee fixes a date and a place, such as the parking area or society office. Residents bring their scrap down, it is weighed flat by flat, and each resident is settled for their own material on the terms agreed in advance.",
    ],
    image: images.paperBales,
    audience: [
      "Housing society committees and secretaries",
      "Residents' welfare associations and building managers",
      "Societies preparing for redevelopment or a building-wide clean-up",
      "Office complexes and campuses that want a staff scrap day",
    ],
    accepts: [
      "Raddi: newspapers, magazines, books and cartons",
      "Household metal: iron, steel, aluminium, copper and brass items",
      "Old appliances and electricals (e-waste rules apply to some items)",
      "Plastic items and containers",
      "Old furniture that residents want to clear",
    ],
    steps: [
      { title: "Agree the date and place", body: "The committee shares the society's location, approximate number of flats, a preferred date and where the collection point will be." },
      { title: "Inform residents", body: "The society circulates the date, time and what can be sold, so residents can keep their scrap ready." },
      { title: "Collection day", body: "Scrap is weighed resident by resident at the collection point and settled on the terms agreed beforehand." },
      { title: "Clean-up", body: "The collection point is cleared at the end of the drive." },
    ],
    faqs: [
      {
        question: "Does each resident get paid separately?",
        answer:
          "That is the usual arrangement — each resident's scrap is weighed and settled separately. The committee can also choose to pool proceeds for the society if residents agree.",
      },
      {
        question: "Can the drive be on a weekend?",
        answer: "Share the dates that suit your society when you enquire; weekend drives are usually the most convenient for residents.",
      },
      {
        question: "What size of society is worth a drive?",
        answer: "It depends on participation more than on the number of flats. Share the number of flats and how many residents you expect to take part, and we will suggest whether a drive makes sense.",
      },
    ],
    relatedServices: ["redevelopment-clearance", "room-clearance", "property-clearance"],
    relatedMaterials: ["paper-scrap", "iron-scrap", "aluminium-scrap", "e-waste"],
    form: "bulk",
    formDefaults: { businessType: "residential", scrapCategory: "mixed" },
    published: true, // TODO(owner): confirm you run society scrap drives.
  },
  {
    slug: "annual-scrap-contract",
    name: "Annual Scrap Contract",
    group: "buying",
    summary: "A yearly agreement for businesses: agreed materials, pickup frequency and valuation basis for all the scrap you generate.",
    metaTitle: "Annual Scrap Contract for Factories, Offices and Retail",
    metaDescription:
      "Put all your scrap under one annual contract — agreed materials, pickup schedule, valuation and paperwork. For factories, offices, retail chains and warehouses.",
    h1: "Annual scrap contracts for businesses",
    intro: [
      "Businesses that generate scrap all year round — factories, warehouses, retail chains, hospitals, hotels and large offices — often sell it informally, to whoever turns up. That makes it hard to track how much is sold, at what value, and whether it was handled properly.",
      "An annual contract puts it on a clear footing. The materials, pickup frequency, basis of valuation, weighing method and documentation are agreed once, and every pickup during the year follows the same terms.",
    ],
    image: images.productionFloor,
    audience: [
      "Factories and manufacturing units with continuous process scrap",
      "Warehouses, distribution centres and e-commerce operations",
      "Retail chains, malls and supermarkets with regular carton waste",
      "Hotels, hospitals and institutions (non-hazardous scrap only)",
      "Facility management companies handling several sites",
    ],
    accepts: [
      "Metal scrap: offcuts, turnings, rejects and maintenance scrap",
      "Cartons, paper and packaging",
      "Plastic film, crates, drums and containers",
      "Pallets and wooden packaging",
      "Old equipment and furniture replaced during the year",
    ],
    steps: [
      { title: "Scrap audit", body: "List each type of scrap, the approximate monthly quantity and where it is stored. Photos or a site visit help." },
      { title: "Proposal", body: "We propose the pickup frequency, how each material is valued over the year and the weighing and paperwork process." },
      { title: "Agreement", body: "Terms are agreed and recorded for the contract period." },
      { title: "Scheduled pickups", body: "Pickups follow the agreed schedule, each one weighed and settled on the contract terms." },
    ],
    faqs: [
      {
        question: "How are prices handled over a full year when scrap rates change?",
        answer:
          "Scrap rates move with commodity markets, so contracts usually link each material's value to a market reference or review it at agreed intervals, rather than fixing one price for the whole year. The method is agreed up front.",
      },
      {
        question: "Can one contract cover several sites?",
        answer: "Yes, share the locations and the scrap generated at each site. Pickups can be scheduled per site under one agreement.",
      },
      {
        question: "What documentation do you provide?",
        answer: "Tell us what your accounts, audit or compliance teams need for each pickup, and we will confirm what can be provided before the contract is agreed.",
      },
    ],
    relatedServices: ["commercial-scrap-collection", "industrial-scrap-buying", "bulk-scrap-buying"],
    relatedMaterials: ["steel-scrap", "cardboard-scrap", "plastic-scrap", "copper-scrap"],
    form: "bulk",
    formDefaults: { businessType: "factory", scrapCategory: "mixed" },
    published: true, // TODO(owner): confirm you offer annual contracts.
  },
];
