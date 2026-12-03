import type { Locality } from "@/types/location";

/**
 * Mumbai — areas outside the core Lower Parel–Khar stretch.
 * Coverage of all Mumbai confirmed by the owner on 2026-11-30.
 *
 * Content describes each area (what is there, what scrap it produces, access
 * conditions) — never claims about specific past jobs or clients.
 * TODO(owner): review each area and set `published: false` anywhere you do
 * not want enquiries from.
 */

const base = { citySlug: "mumbai", coverageConfirmed: true, published: true } as const;

export const mumbaiLocalities: Locality[] = [
  /* ------------------------------------------------------------------ */
  /* South Mumbai                                                        */
  /* ------------------------------------------------------------------ */
  {
    ...base,
    slug: "fort-nariman-point",
    name: "Fort & Nariman Point",
    station: "Churchgate / CSMT",
    zone: "South Mumbai",
    order: 1,
    sides: [
      { name: "Business district", places: ["Nariman Point", "Ballard Estate", "Fort", "Kala Ghoda", "Cuffe Parade"] },
      { name: "Around the stations", places: ["Churchgate", "CSMT", "Flora Fountain", "Colaba"] },
    ],
    localContent: [
      "Fort, Ballard Estate and Nariman Point are Mumbai's oldest business district: banks, shipping and trading companies, law firms, government offices and corporate head offices, many of them in heritage buildings or older office towers.",
      "Scrap here is mostly the contents of offices: steel almirahs and filing cabinets, old wooden and modular furniture, partitions, air conditioners, cabling, and large volumes of old files and records — the kind of paper raddi that builds up over decades in record rooms. Office relocations to BKC and the suburbs often leave whole floors to be emptied.",
      "Parking and loading are tightly controlled in this area, and many heritage buildings have small or old lifts. Removal is usually planned for early mornings, evenings or weekends, depending on the building's rules.",
    ],
    faqs: [
      {
        question: "We are moving our office out of Fort. Can you clear the old floor completely?",
        answer:
          "Yes. Share photos of each room, the floor and lift details, and your handover date. One quotation covers the furniture, metal, paper and electricals we buy and the removal of the rest that we can take.",
      },
      {
        question: "We have years of old files. Can you take them as raddi?",
        answer:
          "Paper is bought as scrap, but confidential records may need certified shredding before they leave your office. Tell us about any confidentiality requirement when you enquire.",
      },
    ],
    seoTitle: "Scrap Dealer in Fort & Nariman Point — Office Clearance",
    seoDescription:
      "Office scrap and old records (raddi) bought from Fort, Ballard Estate, Nariman Point and Colaba offices. Complete office clearance — quote on WhatsApp.",
  },
  {
    ...base,
    slug: "masjid-bunder-crawford-market",
    name: "Masjid Bunder & Crawford Market",
    station: "Masjid / CSMT",
    zone: "South Mumbai",
    order: 2,
    sides: [
      { name: "Markets", places: ["Crawford Market", "Lohar Chawl", "Abdul Rehman Street", "Mangaldas Market"] },
      { name: "Wholesale belt", places: ["Masjid Bunder", "Carnac Bunder", "Mohammed Ali Road"] },
    ],
    localContent: [
      "The area between Crawford Market and Masjid Bunder is one of Mumbai's densest wholesale districts, with traders in electrical goods, hardware, textiles, household goods and food staples packed into narrow lanes and old buildings.",
      "Traders here generate a steady flow of cartons, packaging and plastic, and their godowns and lofts collect damaged stock, old racks, broken fixtures and obsolete goods over the years. When a shop changes hands or a godown is emptied, the clearance usually has to happen quickly and with minimum disruption to neighbouring shops.",
      "Vehicle access is the biggest constraint. Lanes are narrow and crowded during trading hours, so loading is generally planned early in the morning or after the market closes, using a vehicle size the lane can take.",
    ],
    faqs: [
      {
        question: "Can you collect cartons and packaging from our shop regularly?",
        answer:
          "Yes. Tell us roughly how much you generate each week and where it is kept. A regular pickup can be planned around market hours.",
      },
      {
        question: "Our godown is on an upper floor in a narrow lane. Is that a problem?",
        answer:
          "No, but mention the floor, staircase and the nearest point a vehicle can stop. Labour and timing are planned for it in the quotation.",
      },
    ],
    seoTitle: "Scrap Dealer in Masjid Bunder & Crawford Market, Mumbai",
    seoDescription:
      "Godown and shop clearance, cartons and old stock bought from traders around Crawford Market, Lohar Chawl and Masjid Bunder. Pickup planned around market hours.",
  },
  {
    ...base,
    slug: "grant-road",
    name: "Grant Road & Lamington Road",
    station: "Grant Road",
    zone: "South Mumbai",
    order: 3,
    sides: [
      { name: "East", places: ["Lamington Road", "Bhendi Bazaar", "Chor Bazaar", "Kamathipura"] },
      { name: "West", places: ["Gamdevi", "Nana Chowk", "Tardeo Road (north)", "Kennedy Bridge"] },
    ],
    localContent: [
      "Grant Road sits between two very different neighbourhoods. To the east are Lamington Road, Mumbai's best-known market for computer hardware and electronics, and the old trading streets of Bhendi Bazaar and Chor Bazaar. To the west are the residential lanes of Gamdevi and Nana Chowk.",
      "Electronics shops and service centres accumulate old monitors, CPUs, UPS units and components — e-waste that must go through the right channel. Old buildings here, many of them going through redevelopment, are emptied of furniture, metal fixtures and household contents, and shops produce cartons and fixture scrap during refits.",
      "Tell us exactly what you have. Metal, furniture, paper and cartons can usually be quoted directly, while electronic items are checked against the e-waste rules first.",
    ],
    faqs: [
      {
        question: "We have old computer parts from our shop on Lamington Road. Can you take them?",
        answer:
          "Electronic items are e-waste under India's E-Waste Rules. List them in your enquiry and we will confirm clearly what we can take, and what must go to a registered recycler.",
      },
    ],
    seoTitle: "Scrap Dealer in Grant Road & Lamington Road, Mumbai",
    seoDescription:
      "Shop, building and godown clearance around Grant Road, Lamington Road and Bhendi Bazaar. Furniture, metal, cartons and raddi bought — quote on WhatsApp.",
  },
  {
    ...base,
    slug: "mumbai-central-mahalaxmi",
    name: "Mumbai Central & Mahalaxmi",
    station: "Mumbai Central / Mahalaxmi",
    zone: "South Mumbai",
    order: 4,
    sides: [
      { name: "Mumbai Central", places: ["Tardeo", "Bellasis Road", "Nagpada", "Mumbai Central depot area"] },
      { name: "Mahalaxmi", places: ["Jacob Circle (Saat Rasta)", "Haji Ali", "Mahalaxmi racecourse area", "Keshavrao Khadye Marg"] },
    ],
    localContent: [
      "Mumbai Central and Mahalaxmi combine old residential and commercial buildings with newer towers that have come up on redeveloped land. Tardeo has a mix of offices and shops, while the area around Jacob Circle and Keshavrao Khadye Marg includes older workshops and small businesses.",
      "Typical work here includes flats and old tenanted buildings being vacated for redevelopment, offices being refitted, and workshops or shops clearing out old stock, metal and machinery. Older buildings often hold heavy metal fixtures — grills, collapsible gates, water tanks and pipework — that are removed before demolition.",
      "Share the building's access and any society or developer deadlines when you enquire, so the clearance is scheduled in time.",
    ],
    faqs: [
      {
        question: "Our old building is being redeveloped. Can you take the grills and water tanks?",
        answer:
          "Yes, metal fixtures can be bought as scrap. Mention which items are still fixed in place, and confirm with your society or developer that they may be removed.",
      },
    ],
    seoTitle: "Scrap Dealer in Mumbai Central, Tardeo & Mahalaxmi",
    seoDescription:
      "Building clearance before redevelopment, office and workshop scrap around Mumbai Central, Tardeo, Jacob Circle and Mahalaxmi. Request a quotation on WhatsApp.",
  },
  {
    ...base,
    slug: "worli",
    name: "Worli",
    station: "Lower Parel / Mahalaxmi",
    zone: "South Mumbai",
    order: 5,
    sides: [
      { name: "Business", places: ["Annie Besant Road", "Worli Naka", "Dr. E. Moses Road", "Pandurang Budhkar Marg"] },
      { name: "Residential", places: ["BDD Chawls (Worli)", "Worli Koliwada", "Worli Sea Face", "Prabhadevi border"] },
    ],
    localContent: [
      "Worli has become one of Mumbai's main office and luxury residential districts, with corporate towers along Annie Besant Road and Pandurang Budhkar Marg sitting next to older neighbourhoods such as Worli Koliwada and the BDD Chawls, which are being redeveloped.",
      "That produces two distinct kinds of scrap. Office towers generate fit-out and relocation scrap — workstations, chairs, partitions, false ceilings, air conditioners and cabling. Older housing being vacated for redevelopment produces household clearances: furniture, appliances, utensils, raddi and metal fixtures.",
      "Corporate towers usually require gate passes and fixed slots for goods movement; residential lanes need smaller vehicles. Tell us which applies when you enquire.",
    ],
    faqs: [
      {
        question: "Can you clear an office floor in a Worli tower over a weekend?",
        answer:
          "Share your building's rules on weekend and after-hours work and the gate-pass process. The clearance is scheduled within the slots the building allows.",
      },
    ],
    seoTitle: "Scrap Dealer in Worli, Mumbai — Office & Home Clearance",
    seoDescription:
      "Office clearance in Worli's business towers and household clearance in buildings vacating for redevelopment. Furniture, AC, metal and raddi bought.",
  },
  {
    ...base,
    slug: "parel-lalbaug",
    name: "Parel & Lalbaug",
    station: "Parel / Currey Road / Chinchpokli",
    zone: "South Mumbai",
    order: 6,
    sides: [
      { name: "Parel", places: ["Parel village", "Dr. E. Borges Road", "Parel TT", "Bhoiwada"] },
      { name: "Lalbaug", places: ["Lalbaug", "Currey Road", "Chinchpokli", "Kalachowki"] },
    ],
    localContent: [
      "Parel and Lalbaug are at the heart of Mumbai's old textile-mill district. Several mill lands have been redeveloped into office and residential towers, while the surrounding chawls, markets and small workshops continue as before. Parel is also home to major hospitals, including KEM and Tata Memorial.",
      "Scrap here comes from offices in the newer towers, old residential buildings being vacated, and small workshops and printing units that produce metal, paper and machinery scrap. Shops around Lalbaug market add cartons and fixtures.",
      "Hospital clinical waste is regulated separately and is not something we collect, but non-clinical items from institutions — old furniture, steel racks, metal and paper — can be quoted.",
    ],
    faqs: [
      {
        question: "Can you take old furniture and racks from a hospital or clinic?",
        answer:
          "Non-clinical items such as furniture, steel racks, metal and paper can be quoted. Biomedical waste is regulated under the Bio-Medical Waste Management Rules, 2016 and must go to an authorised treatment facility.",
      },
    ],
    seoTitle: "Scrap Dealer in Parel & Lalbaug, Mumbai",
    seoDescription:
      "Scrap buying and clearance in Parel, Lalbaug, Currey Road and Chinchpokli — offices, old buildings, workshops and shops. Request a quotation on WhatsApp.",
  },
  {
    ...base,
    slug: "byculla-mazagaon",
    name: "Byculla & Mazagaon",
    station: "Byculla / Sandhurst Road / Reay Road",
    zone: "South Mumbai",
    order: 7,
    sides: [
      { name: "Byculla", places: ["Byculla market", "Jijamata Udyan (Rani Baug) area", "Agripada", "Clare Road"] },
      { name: "Mazagaon & docks", places: ["Mazagaon", "Darukhana", "Reay Road", "Dockyard Road"] },
    ],
    localContent: [
      "Byculla and Mazagaon sit beside Mumbai's eastern docks. Darukhana, near Reay Road, has long been associated with ship-breaking, steel and scrap trading, and the dock belt still has metal workshops, godowns and transport businesses. Byculla itself mixes old residential buildings, markets and small commercial premises.",
      "Lots from this area are often metal-heavy: steel sections, plates, pipes, machinery and workshop equipment from units along the dock roads, alongside godown clearances and household clearances from older buildings.",
      "Heavy items need the right vehicle and sometimes lifting equipment. Share approximate weights, dimensions and photos so collection can be planned properly. Dock-side roads see heavy truck traffic, so pickups are usually timed to avoid the busiest hours.",
    ],
    faqs: [
      {
        question: "We have heavy steel plates and machine parts. Can you lift them?",
        answer:
          "Share approximate weights, sizes and photos, and whether there is a crane or forklift on site. Lifting and transport are planned before the quotation is confirmed.",
      },
    ],
    seoTitle: "Scrap Dealer in Byculla, Mazagaon & Reay Road",
    seoDescription:
      "Iron, steel and machinery scrap from workshops and godowns around Byculla, Mazagaon, Darukhana and Reay Road, plus building clearances. Quote on WhatsApp.",
  },
  {
    ...base,
    slug: "sewri-wadala",
    name: "Sewri & Wadala",
    station: "Sewri / Wadala Road / Cotton Green",
    zone: "South Mumbai",
    order: 8,
    sides: [
      { name: "Sewri", places: ["Sewri port land", "Cotton Green", "Sewri–Atal Setu approach", "Kala Chowki"] },
      { name: "Wadala", places: ["Wadala Truck Terminal", "Antop Hill", "Bhakti Park", "Wadala East"] },
    ],
    localContent: [
      "Sewri and Wadala grew around Mumbai's port. Port Trust land along Sewri and Cotton Green holds godowns, workshops and transport yards, and the Wadala Truck Terminal is a hub for transporters and logistics businesses. Newer residential towers have come up around Bhakti Park and Wadala East.",
      "Logistics and storage businesses here produce pallets, cartons, stretch film, drums, damaged goods and old racking, as well as vehicle and workshop scrap. Godowns that are being vacated often need a complete clearance before handover.",
      "Large yards and godowns usually have good vehicle access, which makes bulk collection easier — tell us the gate timings and any restrictions on heavy vehicles.",
    ],
    faqs: [
      {
        question: "We are vacating a godown on port land. Can you clear it before handover?",
        answer:
          "Yes. Send photos, the approximate area and your handover date. The quotation covers what we buy and the clearance work, and lists anything that needs separate handling.",
      },
    ],
    seoTitle: "Scrap Dealer in Sewri & Wadala — Godown and Bulk Scrap",
    seoDescription:
      "Godown clearance and bulk scrap from logistics yards, transporters and warehouses in Sewri, Cotton Green and Wadala Truck Terminal. Quote on WhatsApp.",
  },

  /* ------------------------------------------------------------------ */
  /* Western Line (beyond the core area)                                 */
  /* ------------------------------------------------------------------ */
  {
    ...base,
    slug: "santacruz",
    name: "Santacruz",
    station: "Santacruz",
    zone: "Western Line",
    order: 8,
    form: "property",
    sides: [
      { name: "West", places: ["Linking Road (Santacruz)", "Juhu Tara Road", "S. V. Road (Santacruz)", "Santacruz market"] },
      { name: "East", places: ["Kalina", "Vakola", "Prabhat Colony", "Mumbai University Kalina campus area"] },
    ],
    localContent: [
      "Santacruz West is largely residential, with bungalows, housing societies and shopping along Linking Road and S. V. Road. Santacruz East includes Kalina and Vakola, with older neighbourhoods, institutions and commercial premises close to the airport and BKC.",
      "Most enquiries here are residential: flats and bungalows being emptied for sale or redevelopment, storerooms and terraces full of old furniture, appliances and raddi, and metal fixtures removed during renovation. Shops on Linking Road and offices in Santacruz East add fixture and furniture clearances.",
      "Redevelopment is common across Santacruz, so share any developer handover date when you enquire. If the flat is on an upper floor without a lift, mention it — it changes the labour needed and the time the clearance takes.",
    ],
    faqs: [
      {
        question: "Can you clear a bungalow completely before redevelopment?",
        answer:
          "Yes. Send photos of each room, the terrace and any outbuildings, plus the handover date. One quotation covers everything we buy and the clearance.",
      },
    ],
    seoTitle: "Scrap Dealer in Santacruz, Mumbai — Home & Shop Clearance",
    seoDescription:
      "Scrap dealer in Santacruz West and East (Kalina, Vakola) — bungalow and flat clearance, raddi, old furniture and appliances, shop clearance. Quote on WhatsApp.",
  },
  {
    ...base,
    slug: "vile-parle",
    name: "Vile Parle",
    station: "Vile Parle",
    zone: "Western Line",
    order: 9,
    form: "property",
    sides: [
      { name: "West", places: ["JVPD Scheme", "Juhu (Vile Parle side)", "S. V. Road (Vile Parle)", "college area near Mithibai"] },
      { name: "East", places: ["Nehru Road", "Hanuman Road", "Parle market", "Domestic airport side"] },
    ],
    localContent: [
      "Vile Parle is a long-established residential suburb with a cluster of colleges and institutions in the JVPD area on the west side, and busy markets along Nehru Road and Hanuman Road on the east, close to the domestic airport.",
      "Residential societies and old buildings here produce home and storeroom clearances — furniture, appliances, books and raddi, utensils and household metal — and many older buildings are being redeveloped. Institutions and offices replace furniture, steel storage and electricals in batches, and hotels near Juhu refit rooms and kitchens.",
      "If you are an institution or society clearing a large quantity at once, share a list or photos so the right vehicle and labour can be planned.",
    ],
    faqs: [
      {
        question: "Our college is replacing old benches and steel cupboards. Can you buy them?",
        answer:
          "Yes. Share the approximate count, the material (steel, wood) and photos. Steel furniture is bought as scrap, and usable furniture may be valued higher.",
      },
    ],
    seoTitle: "Scrap Dealer in Vile Parle, Mumbai — Home & Institution Scrap",
    seoDescription:
      "Scrap dealer in Vile Parle East and West — society and flat clearance, raddi, old furniture and steel cupboards from homes, colleges and offices.",
  },
  {
    ...base,
    slug: "andheri-east",
    name: "Andheri East",
    station: "Andheri / Chakala / Marol Naka (Metro)",
    zone: "Western Line",
    order: 10,
    sides: [
      { name: "Industrial", places: ["MIDC Andheri", "Marol", "SEEPZ", "Saki Naka", "Andheri–Kurla Road"] },
      { name: "Commercial", places: ["Chakala", "J. B. Nagar", "Sahar / airport area", "Western Express Highway"] },
    ],
    localContent: [
      "Andheri East is one of Mumbai's largest commercial and industrial belts. MIDC Andheri, Marol, SEEPZ and the industrial estates along Andheri–Kurla Road and Saki Naka house manufacturing units, workshops, export units, warehouses and offices, with hotels and corporate offices around Chakala and the airport.",
      "This makes Andheri East a major source of industrial and commercial scrap: sheet metal offcuts and turnings, rejected components, old machines, electrical panels and cable, packaging, pallets and drums, as well as office furniture and fit-out scrap when companies relocate or refit.",
      "Units that generate scrap every month can move to a regular pickup instead of occasional sales. Industrial estates often have gate-entry rules and fixed loading hours, so share them with your enquiry.",
    ],
    faqs: [
      {
        question: "Our MIDC unit generates metal scrap every month. Can you set up regular pickups?",
        answer:
          "Yes. Tell us the materials, the approximate monthly quantity and how much storage you have. We can propose a pickup frequency and how each pickup will be valued.",
      },
      {
        question: "Can you buy old machines from a unit in Saki Naka or Marol?",
        answer:
          "Yes. Send the make, model, condition and nameplate photos. We assess whether a machine is best valued as working equipment, spares or scrap.",
      },
    ],
    seoTitle: "Scrap Dealer in Andheri East — MIDC, Marol & Saki Naka",
    seoDescription:
      "Industrial and office scrap buyer in Andheri East — MIDC, Marol, SEEPZ, Saki Naka, Chakala. Metal, machinery, cable, packaging. Regular pickups available.",
  },
  {
    ...base,
    slug: "andheri-west",
    name: "Andheri West",
    station: "Andheri",
    zone: "Western Line",
    order: 11,
    form: "property",
    sides: [
      { name: "North", places: ["Lokhandwala", "Oshiwara", "Veera Desai Road", "Four Bungalows"] },
      { name: "South", places: ["D. N. Nagar", "Versova", "J. P. Road", "S. V. Road (Andheri)"] },
    ],
    localContent: [
      "Andheri West is one of Mumbai's busiest residential and entertainment hubs. Lokhandwala, Oshiwara and Versova are dense with housing societies and shops, while Veera Desai Road and its surroundings are home to many production houses, studios and media offices.",
      "Residential clearances, shop refits and office moves make up much of the scrap here. Studios and production offices add their own kind of lots — dismantled sets with metal frames, lighting stands, cables and props — alongside furniture and electricals.",
      "Housing societies in Lokhandwala and Oshiwara usually set rules on working hours and lift use; studio premises often need work to be scheduled between shoots. Tell us when you enquire.",
    ],
    faqs: [
      {
        question: "Can you take metal frames and cables from a dismantled set?",
        answer:
          "Yes, metal frames, pipes, cable and lighting stands can be quoted. Send photos and tell us where the material is and when it needs to be cleared.",
      },
    ],
    seoTitle: "Scrap Dealer in Andheri West — Lokhandwala, Oshiwara, Versova",
    seoDescription:
      "Scrap dealer in Andheri West — flat and society clearance, shop and office scrap, studio set metal and cable from Lokhandwala, Oshiwara, Versova, Veera Desai Road.",
  },
  {
    ...base,
    slug: "goregaon",
    name: "Goregaon",
    station: "Goregaon",
    zone: "Western Line",
    order: 12,
    sides: [
      { name: "East", places: ["NESCO / Western Express Highway", "Film City area", "Aarey Road", "Goregaon East industrial units"] },
      { name: "West", places: ["S. V. Road (Goregaon)", "Bangur Nagar", "Motilal Nagar", "Link Road (Goregaon)"] },
    ],
    localContent: [
      "Goregaon East has grown into a major office and events district along the Western Express Highway, including the NESCO exhibition grounds, with Film City and Aarey further east. Goregaon West is largely residential, with markets along S. V. Road and housing around Bangur Nagar and Motilal Nagar.",
      "Offices along the highway generate fit-out and relocation scrap. Exhibitions and productions produce dismantled stall and set material — metal frames, aluminium sections, cable and lighting — that needs to be removed quickly after an event. Residential areas add flat, storeroom and redevelopment clearances.",
      "Event and exhibition clear-outs usually run on tight timelines; share the venue's dismantling window when you enquire.",
    ],
    faqs: [
      {
        question: "Can you collect stall material straight after an exhibition?",
        answer:
          "Share the venue, the dismantling window and photos of the material. Metal and aluminium frames, cable and similar items can be quoted and collection planned within the venue's timings.",
      },
    ],
    seoTitle: "Scrap Dealer in Goregaon East & West, Mumbai",
    seoDescription:
      "Scrap buying in Goregaon — office clearance on the Western Express Highway, exhibition and set metal, and flat and society clearances in Goregaon West.",
  },
  {
    ...base,
    slug: "malad",
    name: "Malad",
    station: "Malad",
    zone: "Western Line",
    order: 13,
    sides: [
      { name: "West", places: ["Mindspace / Link Road", "Evershine Nagar", "Orlem", "Malvani"] },
      { name: "East", places: ["Kurar Village", "Dindoshi", "Pathanwadi", "Western Express Highway (Malad)"] },
    ],
    localContent: [
      "Malad West combines large commercial developments along Link Road, including the Mindspace business park and shopping malls, with dense residential neighbourhoods such as Evershine Nagar and Orlem. Malad East has residential areas, small industries and workshops around Kurar Village, Dindoshi and Pathanwadi.",
      "Offices and retail units on Link Road generate furniture, IT, fit-out and packaging scrap. Small workshops in Malad East produce metal offcuts, plastic and old machinery, and the residential areas on both sides produce home clearances and raddi.",
      "Tell us whether your premises are in a business park with gate rules, or in a lane where a smaller vehicle is needed.",
    ],
    faqs: [
      {
        question: "We are vacating an office in a Malad business park. What do you need from us?",
        answer:
          "Photos or an inventory of each area, your building's rules for goods movement and gate passes, and the handover date.",
      },
    ],
    seoTitle: "Scrap Dealer in Malad East & West, Mumbai",
    seoDescription:
      "Scrap dealer in Malad — office and retail scrap on Link Road and Mindspace, workshop metal and plastic in Malad East, home clearance and raddi. Quote on WhatsApp.",
  },
  {
    ...base,
    slug: "kandivali",
    name: "Kandivali",
    station: "Kandivali",
    zone: "Western Line",
    order: 14,
    sides: [
      { name: "West", places: ["Charkop industrial area", "Mahavir Nagar", "Dahanukar Wadi", "Link Road (Kandivali)"] },
      { name: "East", places: ["Thakur Village", "Akurli Road", "Samta Nagar", "Lokhandwala Township (Kandivali)"] },
    ],
    localContent: [
      "Kandivali West includes the Charkop area, which has a concentration of small-scale industrial units alongside large residential sectors, as well as established housing around Mahavir Nagar and Dahanukar Wadi. Kandivali East has large residential townships such as Thakur Village, with commercial and small industrial premises along Akurli Road.",
      "Small manufacturing and fabrication units generate metal offcuts, turnings, plastic, packaging and old machines — scrap that is well suited to regular pickups. The large residential areas produce flat and society clearances, appliances, furniture and raddi.",
      "If your unit is in Charkop or along Akurli Road, mention the gate timings and whether a forklift or loading help is available.",
    ],
    faqs: [
      {
        question: "Our small unit in Charkop has scrap every few weeks. Is it worth a pickup?",
        answer:
          "Usually yes. Share the type of scrap and the approximate quantity per month, and we will suggest a pickup frequency that makes sense.",
      },
    ],
    seoTitle: "Scrap Dealer in Kandivali — Charkop Industrial & Home Scrap",
    seoDescription:
      "Industrial scrap from Charkop and Akurli Road units, plus flat and society clearances in Kandivali East and West. Metal, plastic, machinery, raddi bought.",
  },
  {
    ...base,
    slug: "borivali",
    name: "Borivali",
    station: "Borivali",
    zone: "Western Line",
    order: 15,
    form: "property",
    sides: [
      { name: "West", places: ["I. C. Colony", "Gorai Road", "Chikuwadi", "Shimpoli"] },
      { name: "East", places: ["Magathane", "Devipada", "Rajendra Nagar", "National Park side"] },
    ],
    localContent: [
      "Borivali is one of Mumbai's largest residential suburbs, with long-established housing societies in I. C. Colony, Shimpoli and along Gorai Road, and residential areas around Magathane and Devipada on the east side near Sanjay Gandhi National Park.",
      "Most scrap here comes from homes: flats being sold or rented out, storerooms and lofts full of old furniture and appliances, raddi and household metal, and buildings vacating for redevelopment. Shops and small commercial premises along the station roads add fixture and carton clearances.",
      "Housing societies usually set working hours and lift rules for removals — share them when you enquire so collection is planned correctly.",
    ],
    faqs: [
      {
        question: "Can you clear a 2BHK flat before it is handed to a tenant?",
        answer:
          "Yes. Send photos of each room and tell us what should stay. The quotation covers what we buy and the removal of the rest that we can take.",
      },
    ],
    seoTitle: "Scrap Dealer in Borivali East & West, Mumbai",
    seoDescription:
      "Scrap dealer in Borivali — flat and society clearance, old furniture, appliances, raddi and metal from I. C. Colony, Gorai Road, Magathane and Devipada.",
  },
  {
    ...base,
    slug: "dahisar",
    name: "Dahisar",
    station: "Dahisar",
    zone: "Western Line",
    order: 16,
    sides: [
      { name: "East", places: ["Dahisar check naka area", "Rawalpada", "Western Express Highway (Dahisar)", "Ketkipada"] },
      { name: "West", places: ["Dahisar West market", "Kandarpada", "Link Road (Dahisar)", "Ashokvan"] },
    ],
    localContent: [
      "Dahisar is Mumbai's northern edge on the Western Line, bordering Mira–Bhayandar. Around the check naka on the Western Express Highway, transporters, godowns and workshops serve traffic entering and leaving the city, while the rest of Dahisar East and West is largely residential.",
      "Transport and storage businesses here produce vehicle and workshop scrap, pallets, cartons and old racking, and godowns need clearing when stock is moved. Residential areas generate flat and storeroom clearances and raddi.",
      "Godowns near the highway are usually easy to reach with larger vehicles, while residential lanes inside Dahisar need smaller ones. If you are just across the city boundary, send your location and PIN code — we will tell you honestly whether we can collect.",
    ],
    faqs: [
      {
        question: "Do you collect from Mira Road or Bhayandar?",
        answer:
          "Our coverage is within Mumbai. Send your exact location and PIN code and we will confirm whether a collection just outside the city is possible.",
      },
    ],
    seoTitle: "Scrap Dealer in Dahisar East & West, Mumbai",
    seoDescription:
      "Scrap buying in Dahisar — godown and workshop scrap near the check naka, transport yard scrap, and home clearances in Dahisar East and West.",
  },

  /* ------------------------------------------------------------------ */
  /* Central Line                                                        */
  /* ------------------------------------------------------------------ */
  {
    ...base,
    slug: "sion",
    name: "Sion",
    station: "Sion",
    zone: "Central Line",
    order: 1,
    sides: [
      { name: "West", places: ["Sion Circle", "Sion hospital area", "Sion–Dharavi road", "Pratiksha Nagar"] },
      { name: "East", places: ["Sion Koliwada", "Sion–Trombay Road", "Chunabhatti border", "Sion Fort area"] },
    ],
    localContent: [
      "Sion sits at a crossroads of the city — between Dharavi, Matunga, Chunabhatti and the Eastern Express Highway. It combines older residential buildings and colonies with markets, institutions such as the Sion hospital, and small businesses spilling over from Dharavi.",
      "Enquiries here include residential and redevelopment clearances, small workshop and trading scrap — metal, plastic, cartons — and non-clinical items from institutions. Its location between the Western and Central lines also makes it easy to combine with nearby pickups.",
      "As elsewhere, clinical or biomedical waste is not collected; non-clinical furniture, racks and metal can be quoted. Traffic around Sion Circle is heavy through the day, so share any preferred pickup window when you enquire.",
    ],
    faqs: [
      {
        question: "Can one quotation cover a flat in Sion and a godown in Dharavi?",
        answer:
          "Yes. List both locations in your enquiry, with photos of each, and they can be quoted and scheduled together.",
      },
    ],
    seoTitle: "Scrap Dealer in Sion, Mumbai — Home, Shop & Workshop Scrap",
    seoDescription:
      "Scrap dealer in Sion East and West — flat and building clearance, workshop metal and plastic, and non-clinical scrap from institutions. Quote on WhatsApp.",
  },
  {
    ...base,
    slug: "kurla",
    name: "Kurla",
    station: "Kurla / Lokmanya Tilak Terminus",
    zone: "Central Line",
    order: 2,
    sides: [
      { name: "West", places: ["Kurla–Andheri Road", "L. B. S. Marg (Kurla)", "Kapadia Nagar", "Pipe Road"] },
      { name: "East", places: ["Nehru Nagar", "Lokmanya Tilak Terminus area", "Chunabhatti", "Kasaiwada"] },
    ],
    localContent: [
      "Kurla is a dense mix of residential neighbourhoods, markets, workshops and small industrial units, at the junction of the Central and Harbour lines and close to BKC and Saki Naka. L. B. S. Marg and Kurla–Andheri Road are lined with garages, fabrication shops, godowns and small factories.",
      "This makes Kurla a steady source of metal scrap, vehicle parts, machinery, plastic and packaging, along with godown and shop clearances. Residential buildings, many of them old, add home and redevelopment clearances.",
      "Lanes off the main roads can be narrow and crowded; mention the access and the nearest loading point so a suitable vehicle is sent.",
    ],
    faqs: [
      {
        question: "Our fabrication shop on L. B. S. Marg has offcuts and old machines. Can you take both?",
        answer:
          "Yes. Send photos and approximate quantities of the offcuts, and details of the machines. They can be quoted together in one visit.",
      },
    ],
    seoTitle: "Scrap Dealer in Kurla — LBS Marg Workshop & Godown Scrap",
    seoDescription:
      "Scrap dealer in Kurla West and East — fabrication and garage scrap on LBS Marg and Kurla–Andheri Road, godown and shop clearance, home clearances.",
  },
  {
    ...base,
    slug: "ghatkopar",
    name: "Ghatkopar",
    station: "Ghatkopar",
    zone: "Central Line",
    order: 3,
    sides: [
      { name: "West", places: ["L. B. S. Marg (Ghatkopar)", "Asalpha", "Jagdusha Nagar", "Ghatkopar–Andheri Link Road"] },
      { name: "East", places: ["Pant Nagar", "Rajawadi", "Garodia Nagar", "Tilak Road (Ghatkopar)"] },
    ],
    localContent: [
      "Ghatkopar is a major commercial and residential suburb on the Central Line, with metro connectivity to Andheri. Ghatkopar West includes commercial and industrial premises along L. B. S. Marg, while Ghatkopar East has established residential areas such as Pant Nagar, Rajawadi and Garodia Nagar, and busy trading streets.",
      "Industrial and commercial premises along L. B. S. Marg produce metal, machinery, electrical and packaging scrap, and traders produce cartons and old stock. Residential societies in Ghatkopar East generate flat and storeroom clearances, appliances and raddi, often linked to redevelopment.",
      "Share whether your premises are on the main road or inside a society, so the vehicle and timing can be planned.",
    ],
    faqs: [
      {
        question: "Our society is going for redevelopment. Can several flats be cleared together?",
        answer:
          "Yes. Share the number of flats, what remains in them and the date by which the building must be vacated. Several flats can be quoted and scheduled together.",
      },
    ],
    seoTitle: "Scrap Dealer in Ghatkopar East & West, Mumbai",
    seoDescription:
      "Scrap buying in Ghatkopar — industrial and commercial scrap on LBS Marg, shop and trader cartons, and society and flat clearances in Ghatkopar East.",
  },
  {
    ...base,
    slug: "vikhroli",
    name: "Vikhroli & Kanjurmarg",
    station: "Vikhroli / Kanjurmarg",
    zone: "Central Line",
    order: 4,
    sides: [
      { name: "West", places: ["L. B. S. Marg (Vikhroli)", "Park Site", "Kanjurmarg West", "Jogeshwari–Vikhroli Link Road"] },
      { name: "East", places: ["Pirojshanagar (Godrej township)", "Kannamwar Nagar", "Tagore Nagar", "Kanjurmarg East"] },
    ],
    localContent: [
      "Vikhroli and Kanjurmarg form an industrial and commercial corridor along L. B. S. Marg and the Eastern Express Highway, including the Godrej township at Pirojshanagar and a growing number of office and commercial developments. The Jogeshwari–Vikhroli Link Road connects the area to Powai and the western suburbs.",
      "Factories, warehouses and offices here produce bulk industrial scrap — metal, machinery, electrical panels, cable and packaging — as well as office fit-out and relocation scrap. Residential colonies such as Kannamwar Nagar and Tagore Nagar add home clearances.",
      "Large premises usually have gate rules, permits and fixed loading windows. Share them early so collection can be scheduled without delays.",
    ],
    faqs: [
      {
        question: "Our plant needs a vendor gate pass and paperwork before pickup. Can you work with that?",
        answer:
          "Yes. Tell us what your security and accounts teams require, and we will confirm what we can provide before the pickup is scheduled.",
      },
    ],
    seoTitle: "Scrap Dealer in Vikhroli & Kanjurmarg — Industrial Scrap",
    seoDescription:
      "Industrial, warehouse and office scrap from Vikhroli and Kanjurmarg — LBS Marg, Eastern Express Highway and JVLR. Bulk metal, machinery and cable bought.",
  },
  {
    ...base,
    slug: "powai",
    name: "Powai",
    station: "Kanjurmarg / Vikhroli (nearest)",
    zone: "Central Line",
    order: 5,
    sides: [
      { name: "Powai", places: ["Hiranandani Gardens", "IIT Bombay area", "Powai Lake side", "Saki Vihar Road"] },
      { name: "Chandivali", places: ["Chandivali", "Chandivali Farm Road", "Raheja Vihar", "Saki Naka border"] },
    ],
    localContent: [
      "Powai has grown into one of Mumbai's main office and residential hubs, centred on Hiranandani Gardens, with technology and corporate offices, hotels and large residential towers. Chandivali, next door, has a mix of offices, studios and residential complexes towards Saki Naka.",
      "Most scrap here comes from offices and tech companies — workstations, chairs, server racks, cabling, air conditioners and IT equipment replaced during refits and moves — and from large residential towers, where flats are cleared for sale or new tenants. Hotels refit rooms and kitchens periodically.",
      "IT equipment is e-waste and is checked against the rules before collection. Wipe or remove drives before handing over any device.",
    ],
    faqs: [
      {
        question: "We are moving offices in Powai. Can you take the furniture and the old servers?",
        answer:
          "Furniture, racks, cabling and metal can be quoted directly. Servers and other IT equipment are e-waste — list them in your enquiry and we will confirm clearly what we can take.",
      },
    ],
    seoTitle: "Scrap Dealer in Powai & Chandivali — Office Clearance",
    seoDescription:
      "Office clearance and scrap buying in Powai and Chandivali — Hiranandani, Saki Vihar Road. Office furniture, cabling, AC, metal; flat clearances in towers.",
  },
  {
    ...base,
    slug: "bhandup",
    name: "Bhandup",
    station: "Bhandup / Nahur",
    zone: "Central Line",
    order: 6,
    sides: [
      { name: "West", places: ["L. B. S. Marg (Bhandup)", "Village Road", "Tank Road", "Nahur"] },
      { name: "East", places: ["Eastern Express Highway (Bhandup)", "Bhandup East colonies", "Kanjur village side"] },
    ],
    localContent: [
      "Bhandup lies along L. B. S. Marg and the Eastern Express Highway, with industrial units and commercial premises along the main roads and large residential areas behind them. Many former industrial plots have been redeveloped into housing and commercial projects, while others remain in use.",
      "Industrial premises produce metal, machinery, electrical and packaging scrap, and sites being redeveloped generate large one-time clearances of old structures, equipment and fixtures. Residential areas add home and society clearances.",
      "For a site clearance before redevelopment, share photos, the approximate area and your schedule so the work can be planned in stages if needed. Regular pickups are also possible for units that are still operating.",
    ],
    faqs: [
      {
        question: "Our old factory site is being redeveloped. Can you buy the remaining structures and machines?",
        answer:
          "Share photos, a rough inventory and whether structures need dismantling. Steel structures and machinery can be quoted; concrete and mixed debris are handled under separate rules.",
      },
    ],
    seoTitle: "Scrap Dealer in Bhandup & Nahur, Mumbai",
    seoDescription:
      "Industrial and site clearance scrap along LBS Marg in Bhandup and Nahur — metal structures, machinery, cable — plus home and society clearances.",
  },
  {
    ...base,
    slug: "mulund",
    name: "Mulund",
    station: "Mulund",
    zone: "Central Line",
    order: 7,
    sides: [
      { name: "West", places: ["L. B. S. Marg (Mulund)", "Mulund West industrial area", "Mulund Colony", "Goregaon–Mulund Link Road"] },
      { name: "East", places: ["Navghar", "Mulund check naka area", "Mithagar Road", "Mulund East market"] },
    ],
    localContent: [
      "Mulund is the last Mumbai suburb on the Central Line before Thane. Mulund West has industrial and commercial premises along L. B. S. Marg alongside large residential areas, and Mulund East has established residential neighbourhoods and markets, with the check naka on the Eastern Express Highway.",
      "Industrial units produce metal, machinery, packaging and electrical scrap, while warehouses and transporters near the highway produce pallets, cartons and old racking. Residential societies across Mulund generate home clearances, raddi and appliances.",
      "If your premises are just across the boundary in Thane, we collect there too — Thane station area, Wagle Estate and Ghodbunder Road included. Send the location and PIN code with your photos.",
    ],
    faqs: [
      {
        question: "Do you collect from Thane?",
        answer:
          "Yes. We collect in Thane as well — around Thane station, Wagle Estate and along Ghodbunder Road. Send photos, the location and PIN code on WhatsApp.",
      },
    ],
    seoTitle: "Scrap Dealer in Mulund East & West, Mumbai",
    seoDescription:
      "Scrap dealer in Mulund — industrial scrap along LBS Marg, warehouse and transporter scrap near the check naka, and home and society clearances.",
  },

  /* ------------------------------------------------------------------ */
  /* Harbour Line                                                        */
  /* ------------------------------------------------------------------ */
  {
    ...base,
    slug: "chembur",
    name: "Chembur",
    station: "Chembur / Tilak Nagar",
    zone: "Harbour Line",
    order: 1,
    sides: [
      { name: "Residential", places: ["Chembur Naka", "Diamond Garden", "Tilak Nagar", "Chembur Camp"] },
      { name: "Industrial", places: ["Mahul", "Trombay", "R. C. Marg", "Vashi Naka"] },
    ],
    localContent: [
      "Chembur combines one of the eastern suburbs' main residential and shopping areas — around Chembur Naka, Diamond Garden and Tilak Nagar — with a heavy-industry belt towards Mahul and Trombay, home to refineries, fertiliser and chemical plants and their contractors.",
      "Residential areas produce flat, society and shop clearances. The industrial belt and its contractors generate metal, structural steel, pipes, cable and old equipment. Anything that has been in contact with chemicals or oil must be declared up front, because hazardous waste is handled under separate rules.",
      "Tell us exactly what the material is and what it was used for, and we will confirm whether it can be quoted.",
    ],
    faqs: [
      {
        question: "Can you buy steel pipes and structures from a contractor working in Mahul?",
        answer:
          "Clean metal can be quoted. Declare whether any material held chemicals, oil or hazardous substances — such items are handled under separate rules and may need decontamination or a different channel.",
      },
    ],
    seoTitle: "Scrap Dealer in Chembur, Tilak Nagar & Mahul",
    seoDescription:
      "Scrap dealer in Chembur — flat, society and shop clearance, and clean metal, pipes and structural steel from contractors in the Mahul and Trombay belt.",
  },
  {
    ...base,
    slug: "govandi-mankhurd",
    name: "Govandi & Mankhurd",
    station: "Govandi / Mankhurd",
    zone: "Harbour Line",
    order: 2,
    sides: [
      { name: "Govandi", places: ["Deonar", "Shivaji Nagar", "Baiganwadi", "Ghatkopar–Mankhurd Link Road"] },
      { name: "Mankhurd", places: ["Mankhurd", "Mandala", "Trombay side", "Sion–Panvel Highway (Mankhurd)"] },
    ],
    localContent: [
      "Govandi and Mankhurd are on the eastern edge of Mumbai, along the Sion–Panvel Highway and the Ghatkopar–Mankhurd Link Road, at the approach to Navi Mumbai. The area combines dense residential neighbourhoods with godowns, workshops, small units and scrap and recycling businesses.",
      "Workshops and godowns here generate metal, plastic, cartons and machinery scrap, and transport businesses along the highway produce vehicle and yard scrap. Residential areas add home clearances.",
      "Highway access makes bulk collection easier from premises on the main roads; inside the neighbourhoods, tell us the lane width and loading point. Units that produce scrap every week can move to a regular pickup rather than occasional sales, which keeps valuable floor space clear.",
    ],
    faqs: [
      {
        question: "Do you collect from Navi Mumbai, such as Vashi or Turbhe?",
        answer:
          "Yes. We collect across Navi Mumbai, including Vashi, the TTC industrial area from Turbhe to Rabale, Nerul, Belapur, Kharghar and Taloja. Send photos, your sector and PIN code on WhatsApp.",
      },
    ],
    seoTitle: "Scrap Dealer in Govandi & Mankhurd, Mumbai",
    seoDescription:
      "Scrap buying in Govandi, Deonar and Mankhurd — godown, workshop and transport yard scrap along the Sion–Panvel Highway, plus home clearances.",
  },
];
