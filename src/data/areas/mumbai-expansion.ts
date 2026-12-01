import type { Locality } from "@/types/location";

/**
 * Extended Mumbai station and industrial-hub coverage across South Mumbai,
 * Western Line, Central Line and Harbour Line.
 *
 * Every entry meets the publishing gates in `src/lib/pseo.ts`:
 * - unique slug (never clashing with services/materials)
 * - ≥ 100 words of real local content
 * - ≥ 2 named places across sides
 * - ≥ 1 local FAQ
 * - unique SEO title and ≤ 170-char SEO description
 */

const base = { citySlug: "mumbai", coverageConfirmed: true, published: true } as const;

export const mumbaiExpansionLocalities: Locality[] = [
  /* ------------------------------------------------------------------ */
  /* South Mumbai                                                        */
  /* ------------------------------------------------------------------ */
  {
    ...base,
    slug: "colaba-cuffe-parade",
    form: "property",
    name: "Colaba & Cuffe Parade",
    station: "Churchgate / Colaba",
    zone: "South Mumbai",
    order: 0,
    sides: [
      {
        name: "Colaba",
        places: ["Colaba Causeway", "Apollo Bunder", "Sassoon Dock", "Navy Nagar", "PIN 400001 / 400005"],
      },
      {
        name: "Cuffe Parade",
        places: ["Cuffe Parade", "Maker Towers", "Jolly Maker", "World Trade Centre", "Badhwar Park"],
      },
    ],
    localContent: [
      "Colaba and Cuffe Parade form the southern tip of Mumbai, mixing high-rise residential towers, diplomatic and corporate offices around World Trade Centre, heritage buildings along Colaba Causeway, hotels, restaurants and the Sassoon Dock area.",
      "Scrap and clearance work here usually comes from flat and penthouse clearances before renovation or sale, office refits in Cuffe Parade, and restaurant or retail shop upgrades. Typical items include steel and wooden furniture, split and window ACs, kitchen stainless steel, copper cabling, old appliances, paper raddi and iron grills.",
      "High-rise towers in Cuffe Parade and heritage buildings in Colaba enforce strict society timings, service-lift permissions and gate passes. Share your building rules and PIN code on WhatsApp so our team can quote accurately and schedule collection without disrupting neighbours.",
    ],
    faqs: [
      {
        question: "Do you collect scrap from high-rise societies in Cuffe Parade?",
        answer:
          "Yes. Share the building name, floor, service-lift hours and society gate-pass process when you enquire, and we will schedule pickup in the permitted slot.",
      },
      {
        question: "Can you buy old ACs, appliances and kitchen steel from Colaba restaurants or flats?",
        answer:
          "Yes. Send photos on WhatsApp for a quick quotation on old ACs, fridges, commercial kitchen steel, furniture, metal and raddi.",
      },
    ],
    seoTitle: "Scrap Dealer & Kabadiwala in Colaba & Cuffe Parade, Mumbai",
    seoDescription:
      "Bulk scrap buyer and kabadiwala in Colaba & Cuffe Parade (400001/400005). Flat and office clearance, old ACs, copper, iron, raddi — WhatsApp for pickup.",
  },
  {
    ...base,
    slug: "marine-lines-kalbadevi",
    name: "Marine Lines & Kalbadevi",
    station: "Marine Lines / Charni Road",
    zone: "South Mumbai",
    order: 2.5,
    sides: [
      {
        name: "East (Markets)",
        places: ["Kalbadevi Road", "Bhuleshwar", "Zaveri Bazaar", "Princess Street", "Thakurdwar", "PIN 400002"],
      },
      {
        name: "West (Seaface & Girgaon)",
        places: ["Marine Lines", "Marine Drive", "Charni Road", "Girgaon Chowpatty", "Opera House", "PIN 400004"],
      },
    ],
    localContent: [
      "Marine Lines, Kalbadevi, Bhuleshwar and Charni Road sit at the heart of South Mumbai's wholesale textile, chemical, bullion and book markets alongside Marine Drive offices and old Girgaon wadis.",
      "Shops, trading offices and upper-floor godowns here generate steady volumes of paper raddi, old account ledgers, cartons (gatta), plastic packaging, brass and steel hardware, AC units, old safes and iron racks. Buildings undergoing repair or redevelopment also release heavy iron grills, gates and old teak or steel furniture.",
      "Because lanes in Kalbadevi, Bhuleshwar and Zaveri Bazaar are narrow and busy during market hours, our pickups are planned early morning or late evening with compact vehicles that can load quickly.",
    ],
    faqs: [
      {
        question: "Our shop and godown are inside Kalbadevi market lanes. Can you arrange pickup?",
        answer:
          "Yes. We regularly plan early-morning or off-peak pickups around Kalbadevi, Princess Street and Bhuleshwar using smaller vehicles suited to narrow lanes.",
      },
      {
        question: "Do you buy bulk cartons, old account books and metal racks?",
        answer:
          "Yes. Cartons (gatta), paper raddi, steel racks, iron, brass and old shop fittings can all be quoted together in a single pickup.",
      },
    ],
    seoTitle: "Scrap Dealer in Marine Lines, Kalbadevi & Charni Road",
    seoDescription:
      "Scrap buyer and raddi/bhangarwala in Marine Lines, Kalbadevi, Bhuleshwar & Charni Road. Shop, godown & office clearance, cartons, raddi, loha, copper.",
  },
  {
    ...base,
    slug: "malabar-hill-breach-candy",
    form: "property",
    name: "Malabar Hill & Breach Candy",
    station: "Grant Road / Charni Road",
    zone: "South Mumbai",
    order: 3.5,
    sides: [
      {
        name: "Malabar Hill",
        places: ["Walkeshwar", "Nepean Sea Road", "Hanging Gardens area", "Ridge Road", "Teen Batti", "PIN 400006"],
      },
      {
        name: "Breach Candy & Pedder Road",
        places: ["Breach Candy", "Warden Road (Bhulabhai Desai Rd)", "Kemps Corner", "Pedder Road", "Altamount Road", "PIN 400026"],
      },
    ],
    localContent: [
      "Malabar Hill, Walkeshwar, Breach Candy, Kemps Corner, Altamount Road and Pedder Road are established South Mumbai residential neighbourhoods with large apartments, sea-facing towers, independent bungalows and older cooperative housing societies.",
      "Most requests from this belt are complete flat or bungalow clearances before interior renovation, property sale or redevelopment. We buy old split and window ACs, refrigerators, washing machines, solid wooden and steel furniture, brass and copper utensils (pital and tamba bartan), old books, newspapers (raddi), electrical wiring and replaced iron grills or gates.",
      "Societies on Nepean Sea Road, Warden Road, Altamount Road and Walkeshwar follow strict parking, security and service-lift guidelines. Share photos and society timings on WhatsApp for an upfront quotation, digital weighing outside your building, and calm, well-coordinated removal.",
    ],
    faqs: [
      {
        question: "Can you clear an entire flat before interior renovation starts?",
        answer:
          "Yes. Send photos of each room and your handover timeline. We buy the scrap, appliances, furniture and metal together so the flat is cleared in one planned visit.",
      },
      {
        question: "Do you buy old pital, tamba, steel utensils and household ACs?",
        answer:
          "Yes. Brass (pital), copper (tamba), stainless steel utensils, old ACs, wiring and household raddi are weighed digitally in front of you.",
      },
    ],
    seoTitle: "Scrap Buyer in Malabar Hill, Breach Candy & Pedder Road",
    seoDescription:
      "Home, flat & bungalow clearance in Malabar Hill, Walkeshwar, Breach Candy, Kemps Corner & Pedder Road. Old ACs, furniture, pital/tamba bartan, raddi.",
  },
  {
    ...base,
    slug: "chinchpokli-currey-road",
    name: "Chinchpokli & Currey Road",
    station: "Chinchpokli / Currey Road",
    zone: "South Mumbai",
    order: 6.5,
    sides: [
      {
        name: "Chinchpokli",
        places: ["Chinchpokli East & West", "Arthur Road", "Dr. B. Ambedkar Road", "Saat Rasta border", "PIN 400011 / 400012"],
      },
      {
        name: "Currey Road",
        places: ["Currey Road", "Lower Parel East", "Bharatmata Cinema area", "Lalbaug border", "PIN 400013"],
      },
    ],
    localContent: [
      "Chinchpokli and Currey Road sit right next to Lower Parel and Lalbaug, combining old industrial galas, commercial printing presses, small fabrication workshops, wholesale godowns and redeveloping residential chawls and apartment towers.",
      "Scrap from this stretch ranges from printing paper offcuts, cartons (gatta) and binding wire to mild steel offcuts, cast iron (loha / lokhand) machine parts, copper windings, electrical switchgear, and complete flat, shop or gala clearances before redevelopment.",
      "Being just minutes away from our Mahim shop on Mogal Lane, our team can inspect bulk lots quickly and arrange calibrated digital weighing, instant UPI or cash settlement, and same-day or next-day pickup according to gala or society loading rules.",
    ],
    faqs: [
      {
        question: "Do you buy printing press paper waste and industrial iron scrap near Currey Road?",
        answer:
          "Yes. We buy bulk printing waste, cartons, MS offcuts, cast iron, motors and electrical scrap from galas and workshops around Chinchpokli and Currey Road.",
      },
      {
        question: "Can you clear an old gala or workshop shutting down or shifting?",
        answer:
          "Yes. Share photos of the machinery, racks, metal and remaining material and we will quote for complete gala clearance.",
      },
    ],
    seoTitle: "Scrap Dealer in Chinchpokli & Currey Road, Mumbai",
    seoDescription:
      "Bulk scrap dealer & bhangarwala in Chinchpokli & Currey Road. Gala clearance, printing waste, loha/lokhand, machinery, copper wire — fast pickup.",
  },
  {
    ...base,
    slug: "reay-road-cotton-green",
    name: "Reay Road & Cotton Green",
    station: "Reay Road / Cotton Green / Dockyard Road",
    zone: "South Mumbai",
    order: 9,
    sides: [
      {
        name: "Reay Road & Darukhana",
        places: ["Reay Road", "Darukhana", "Barrister Nath Pai Marg", "Dockyard Road", "Mazgaon Dock belt", "PIN 400010"],
      },
      {
        name: "Cotton Green",
        places: ["Cotton Green", "Kalachowki", "Abhyudaya Nagar", "Tank Bunder", "Ghodapdeo", "PIN 400033"],
      },
    ],
    localContent: [
      "Reay Road, Darukhana, Dockyard Road and Cotton Green make up one of Mumbai's oldest port, steel, timber and warehousing belts. Alongside ship-repair contractors and engineering workshops, there are large godowns, transport yards and residential colonies in Abhyudaya Nagar and Kalachowki.",
      "This corridor handles heavy volumes of ferrous and non-ferrous scrap: structural steel, plates, pipes, heavy melting iron (loha / lokhand), copper cable, brass valves, stainless steel, old machinery, drums and wooden or plastic pallets.",
      "Share approximate tonnage, material grade and loading bay details on WhatsApp. For heavy lots we arrange commercial vehicles and digital weighment at your yard or weighbridge.",
    ],
    faqs: [
      {
        question: "Do you buy heavy iron, structural steel and contractor lots near Reay Road and Darukhana?",
        answer:
          "Yes. We quote for bulk MS sections, heavy melting scrap, pipes, copper cable, brass valves and disused machinery across Reay Road, Cotton Green and Kalachowki.",
      },
      {
        question: "Do you also collect residential scrap from Abhyudaya Nagar and Kalachowki?",
        answer:
          "Yes. We cover home clearances, redevelopment flat pickups, old ACs, furniture and raddi in Kalachowki and Cotton Green.",
      },
    ],
    seoTitle: "Scrap Buyer in Reay Road, Cotton Green & Dockyard Road",
    seoDescription:
      "Bulk scrap dealer in Reay Road, Cotton Green, Dockyard Road & Kalachowki. Heavy iron (loha/lokhand), steel, copper cable, drums & godown clearance.",
  },

  /* ------------------------------------------------------------------ */
  /* Western Line                                                        */
  /* ------------------------------------------------------------------ */
  {
    ...base,
    slug: "bandra-kurla-complex",
    name: "BKC & Kalina",
    station: "Bandra East / Santacruz East / Kurla",
    zone: "Western Line",
    order: 7.5,
    sides: [
      {
        name: "BKC & Bandra East",
        places: ["Bandra Kurla Complex (BKC)", "G Block BKC", "Kalanagar", "Government Colony", "MIG Colony", "PIN 400051"],
      },
      {
        name: "Kalina & Santacruz East",
        places: ["Kalina", "CST Road", "Mumbai University area", "Vakola", "BKC Connector", "PIN 400098 / 400055"],
      },
    ],
    localContent: [
      "Bandra Kurla Complex (BKC), Kalanagar and Kalina form Mumbai's premier financial and commercial district, surrounded by corporate headquarters, consulates, banks, coworking spaces, commercial estates along CST Road and residential colonies in Bandra East and Vakola.",
      "Commercial towers in BKC regularly clear workstations, chairs, glass and aluminium partitions, modular desks, server racks, copper network cabling, old UPS battery banks, air conditioners and bulk office files (raddi) during lease handovers. Nearby Kalina and Vakola add warehouse, studio and flat clearances.",
      "BKC buildings require strict gate passes, contractor indemnity/entry approvals and night or weekend service-lift slots. Just minutes from our Mahim base, we plan clearances smoothly around your facility team's rules.",
    ],
    faqs: [
      {
        question: "Can you handle after-hours or weekend office clearance in BKC G Block?",
        answer:
          "Yes. Most BKC commercial towers only permit material movement after 8 PM or on weekends. Share your building's gate-pass rules and handover date when you enquire.",
      },
      {
        question: "Do you collect old workstations, UPS batteries and cabling from Kalina and Bandra East?",
        answer:
          "Yes. Office furniture, cabling, UPS batteries, ACs and paper records can be quoted together, with regulated e-waste checked up front.",
      },
    ],
    seoTitle: "Scrap Buyer & Office Clearance in BKC, Bandra East & Kalina",
    seoDescription:
      "Corporate office clearance & bulk scrap buyer in BKC, Bandra East, Kalanagar & Kalina (400051/400098). Furniture, AC, copper cable, UPS batteries, raddi.",
  },
  {
    ...base,
    slug: "saki-naka-marol",
    name: "Saki Naka & Marol MIDC",
    station: "Saki Naka / Marol Naka Metro / Andheri East",
    zone: "Western Line",
    order: 10.5,
    sides: [
      {
        name: "Marol & SEEPZ",
        places: ["Marol MIDC", "SEEPZ", "Marol Pipe Line", "Militiary Road", "Times Square / Mittal Estate", "PIN 400059 / 400093"],
      },
      {
        name: "Saki Naka & Asalpha",
        places: ["Saki Naka", "Andheri–Kurla Road", "Saki Vihar Road", "Kurla-Andheri industrial belt", "Asalpha", "PIN 400072"],
      },
    ],
    localContent: [
      "Saki Naka, Marol MIDC and SEEPZ make up one of Mumbai's busiest manufacturing, IT, packaging, printing and logistics corridors along Andheri–Kurla Road, Saki Vihar Road and Military Road.",
      "Factories, engineering workshops, corporate offices and distribution warehouses here generate continuous industrial scrap: stainless steel and MS offcuts (lokhand / patra), brass (pital) and aluminium turnings, electrical panels, copper (tamba) cables, packaging cartons, plastic crates and drums, disused machinery and office refit material.",
      "We offer both one-time factory or godown clearances and scheduled monthly scrap pickups with calibrated digital weighing, weighment slips or documentation on request, and commercial vehicles suited to MIDC industrial lanes.",
    ],
    faqs: [
      {
        question: "Do you offer regular monthly scrap pickups for units in Marol MIDC and Saki Naka?",
        answer:
          "Yes. Share the types of scrap your unit generates (metal offcuts, cartons, plastic, cable, turnings) and approximate monthly volume to set up a regular pickup.",
      },
      {
        question: "Can you clear an entire industrial gala or warehouse along Andheri–Kurla Road?",
        answer:
          "Yes. Send photos or a walkthrough video on WhatsApp for a combined quotation on machinery, racking, metal and leftover stock.",
      },
    ],
    seoTitle: "Industrial Scrap Buyer in Saki Naka, Marol MIDC & SEEPZ",
    seoDescription:
      "Industrial & bulk scrap buyer in Saki Naka, Marol MIDC & SEEPZ (400072/400093). Metal offcuts, machinery, copper wire, cartons, plastic & office clearance.",
  },
  {
    ...base,
    slug: "juhu-versova",
    form: "property",
    name: "Juhu & Versova",
    station: "Vile Parle West / Andheri West / Versova Metro",
    zone: "Western Line",
    order: 11.5,
    sides: [
      {
        name: "Juhu",
        places: ["Juhu Tara Road", "JVPD Scheme", "Gulmohar Road", "Juhu Lane", "Juhu Circle", "PIN 400049"],
      },
      {
        name: "Versova & Seven Bungalows",
        places: ["Versova", "Yari Road", "Seven Bungalows", "Four Bungalows", "Lokhandwala Back Road", "PIN 400061 / 400053"],
      },
    ],
    localContent: [
      "Juhu, JVPD Scheme, Versova, Seven Bungalows and Four Bungalows combine sea-facing bungalows, film and media production houses, post-production studios, hotels and high-density cooperative housing societies.",
      "Enquiries from Juhu and Versova typically cover complete bungalow and flat clearances before redevelopment or interior renovation, production studio props and iron/aluminium trusses, commercial kitchen stainless steel, split and window ACs, old appliances, solid wooden furniture, brass/copper utensils (pital and tamba bartan) and bulk household raddi.",
      "Whether you need a kabadiwala or bhangarwala pickup for a single flat or an entire property clearance, we weigh everything transparently on digital scales right outside your premises and pay instantly via cash or UPI.",
    ],
    faqs: [
      {
        question: "Do you pick up household scrap, old ACs and furniture from Juhu and Versova flats?",
        answer:
          "Yes. We cover JVPD Scheme, Juhu Tara Road, Yari Road, Seven Bungalows and Four Bungalows for home pickups and full flat clearances.",
      },
      {
        question: "Can you clear film studio sets, metal frames and electrical scrap in Versova or Four Bungalows?",
        answer:
          "Yes. Send photos of the metal frames, wood, cables and equipment on WhatsApp for a single clearance quote.",
      },
    ],
    seoTitle: "Scrap Buyer & Kabadiwala in Juhu, Versova & Seven Bungalows",
    seoDescription:
      "Scrap dealer & kabadiwala in Juhu, JVPD, Versova & Seven Bungalows (400049/400061). Flat & bungalow clearance, old ACs, furniture, iron, copper, raddi.",
  },
  {
    ...base,
    slug: "jogeshwari-ram-mandir",
    name: "Jogeshwari & Ram Mandir",
    station: "Jogeshwari / Ram Mandir",
    zone: "Western Line",
    order: 11.8,
    sides: [
      {
        name: "West (Oshiwara & S.V. Road)",
        places: ["Jogeshwari West", "Oshiwara", "Ram Mandir West", "S. V. Road (Jogeshwari)", "Patliputra / Behram Baug", "PIN 400102"],
      },
      {
        name: "East (JVLR & Caves Road)",
        places: ["Jogeshwari East", "JVLR", "Caves Road", "Majas Depot", "Shyam Nagar", "PIN 400060"],
      },
    ],
    localContent: [
      "Jogeshwari and Ram Mandir sit between Andheri and Goregaon along S. V. Road, the Western Express Highway and the Jogeshwari–Vikhroli Link Road (JVLR). The area includes Oshiwara's furniture and timber markets, commercial estates near Ram Mandir station, and busy residential neighbourhoods on both sides.",
      "Common scrap enquiries here include office and showroom refits in Oshiwara, workshop and garage scrap (iron, aluminium, batteries, motors), commercial packaging cartons, and residential flat or building clearances along Caves Road and Behram Baug.",
      "Quick access via Western Express Highway and S. V. Road lets our pickup vehicles reach Jogeshwari East and West promptly for scheduled or same-day bulk pickups.",
    ],
    faqs: [
      {
        question: "Do you cover Oshiwara and commercial estates near Ram Mandir station?",
        answer:
          "Yes. We pick up from showrooms, offices, furniture workshops and industrial units around Oshiwara, Ram Mandir and Behram Baug.",
      },
      {
        question: "Can you collect old garage batteries, iron scrap and household raddi in Jogeshwari East?",
        answer:
          "Yes. Lead-acid batteries, iron (loha), copper wire, old appliances and raddi are all bought with digital weighing.",
      },
    ],
    seoTitle: "Scrap Dealer & Bhangarwala in Jogeshwari & Ram Mandir",
    seoDescription:
      "Scrap buyer & kabadiwala in Jogeshwari East/West, Ram Mandir & Oshiwara (400060/400102). Showroom, workshop & flat clearance, loha, copper, AC, raddi.",
  },

  /* ------------------------------------------------------------------ */
  /* Central Line                                                        */
  /* ------------------------------------------------------------------ */
  {
    ...base,
    slug: "vidyavihar",
    name: "Vidyavihar",
    station: "Vidyavihar",
    zone: "Central Line",
    order: 2.5,
    sides: [
      {
        name: "West (LBS Marg & Kirol)",
        places: ["Vidyavihar West", "Kirol Road", "L. B. S. Marg (Vidyavihar)", "Neelkanth Kingdom area", "Premier Road", "PIN 400086"],
      },
      {
        name: "East (Somaiya & Tilak Nagar border)",
        places: ["Vidyavihar East", "Somaiya Vidyavihar campus area", "Rajawadi border", "Ghatkopar East border", "PIN 400077"],
      },
    ],
    localContent: [
      "Vidyavihar lies between Kurla and Ghatkopar on the Central Line, linking industrial and commercial plots along L. B. S. Marg, Premier Road and Kirol Road on the west with large educational campuses and established residential societies on the east.",
      "Scrap generated in Vidyavihar includes bulk books, notebooks, exam papers and office records (raddi) from colleges and coaching centres, industrial iron (loha / lokhand), copper wire and packaging cartons along L. B. S. Marg, and residential appliances, split ACs, furniture and steel or brass utensils from housing societies.",
      "Whether it is a housing society annual raddi-bhangar drive or a commercial gala clearance, share photos and location details on WhatsApp for clear pricing and free pickup on order.",
    ],
    faqs: [
      {
        question: "Do you arrange society scrap drives and bulk book/paper pickups in Vidyavihar?",
        answer:
          "Yes. Housing societies and institutions around Vidyavihar East and West can book a single-day drive or bulk paper, book and bhangar pickup.",
      },
      {
        question: "Can you collect industrial scrap from units along Kirol Road and L. B. S. Marg?",
        answer:
          "Yes. We buy steel offcuts, iron, copper cable, aluminium, cartons and old machinery from industrial and commercial units in Vidyavihar West.",
      },
    ],
    seoTitle: "Scrap Dealer & Kabadiwala in Vidyavihar East & West",
    seoDescription:
      "Bulk scrap buyer & raddiwala in Vidyavihar East/West (400077/400086). Society scrap drives, books & raddi, LBS Marg industrial scrap, home clearance.",
  },
  {
    ...base,
    slug: "kanjurmarg",
    name: "Kanjurmarg",
    station: "Kanjurmarg",
    zone: "Central Line",
    order: 4.5,
    sides: [
      {
        name: "West (LBS Marg & JVLR)",
        places: ["Kanjurmarg West", "L. B. S. Marg (Kanjurmarg)", "JVLR Junction", "Runwal Forests area", "Huma Mall area", "PIN 400078"],
      },
      {
        name: "East (EEH & Industrial)",
        places: ["Kanjurmarg East", "Eastern Express Highway", "Kanjur Village", "Datar Colony", "Kanjur Industrial belt", "PIN 400042"],
      },
    ],
    localContent: [
      "Kanjurmarg connects the Central Line with Powai and the Western suburbs via the Jogeshwari–Vikhroli Link Road (JVLR), while L. B. S. Marg and the Eastern Express Highway carry steady commercial, warehousing and industrial traffic.",
      "The area hosts IT parks, logistics warehouses, engineering workshops and large residential complexes. Typical pickups involve corporate office refit scrap (workstations, chairs, partitions, ACs, copper cabling), warehouse racking and cartons (gatta), manufacturing iron and steel offcuts, and household clearances or raddi pickups in new and old societies.",
      "Direct highway and JVLR connectivity lets us deploy compact tempos or larger trucks depending on your lot size, gate-pass rules and complex loading-bay timings.",
    ],
    faqs: [
      {
        question: "Can you clear office scrap and IT workstations from complexes near JVLR and LBS Marg?",
        answer:
          "Yes. Workstations, chairs, partitions, ACs, cabling and electrical panels are quoted together, with e-waste rules checked for IT devices.",
      },
      {
        question: "Do you pick up household scrap and old appliances from societies in Kanjurmarg East and West?",
        answer:
          "Yes. Send a quick photo of your appliances, furniture or raddi on WhatsApp and we will confirm a doorstep slot.",
      },
    ],
    seoTitle: "Scrap Dealer & Bhangarwala in Kanjurmarg East & West",
    seoDescription:
      "Scrap buyer in Kanjurmarg East & West (400042/400078) near LBS Marg & JVLR. Office & warehouse clearance, industrial metal, ACs, raddi, home pickup.",
  },
  {
    ...base,
    slug: "nahur",
    name: "Nahur",
    station: "Nahur",
    zone: "Central Line",
    order: 6.5,
    sides: [
      {
        name: "West (Industrial & LBS)",
        places: ["Nahur West", "L. B. S. Marg (Nahur)", "Sonapur", "Industrial estates (Nahur)", "Goregaon–Mulund Link Rd", "PIN 400078"],
      },
      {
        name: "East (Residential & EEH)",
        places: ["Nahur East", "Eastern Express Highway", "Neelam Nagar border", "Mulund–Bhandup East belt", "PIN 400080"],
      },
    ],
    localContent: [
      "Nahur sits between Bhandup and Mulund along L. B. S. Marg and the Goregaon–Mulund Link Road (GMLR), featuring dense small-scale industrial estates around Sonapur on the west and quiet residential towers on the east.",
      "Workshops, fabrication units and warehouses near Sonapur and Nahur West regularly sell MS and SS offcuts, cast iron (loha / lokhand), brass (pital) and aluminium turnings, old machinery, empty drums and packaging cartons. Residential towers on Nahur East add flat clearances, old split ACs, wooden furniture and housing society scrap drives.",
      "We weigh all loads on calibrated digital scales in front of you and pay on the spot via UPI or cash as soon as loading finishes.",
    ],
    faqs: [
      {
        question: "Do you buy industrial metal offcuts and turnings from Nahur West workshops?",
        answer:
          "Yes. We buy mild steel, stainless steel, cast iron, brass, copper, aluminium and disused workshop machinery in one-off or monthly pickups.",
      },
      {
        question: "Is doorstep pickup free for residential societies in Nahur East?",
        answer:
          "Yes, pickup is free on confirmed bulk and household orders — share photos on WhatsApp for a quick quotation.",
      },
    ],
    seoTitle: "Scrap Dealer & Kabadiwala in Nahur East & West, Mumbai",
    seoDescription:
      "Scrap buyer in Nahur East & West (400078/400080) near LBS Marg & Sonapur. Industrial metal, machinery, cartons, plus home & society scrap pickup.",
  },

  /* ------------------------------------------------------------------ */
  /* Harbour Line                                                        */
  /* ------------------------------------------------------------------ */
  {
    ...base,
    slug: "wadala-gtb-nagar",
    name: "Wadala & GTB Nagar",
    station: "Wadala Road / GTB Nagar / Bhakti Park",
    zone: "Harbour Line",
    order: 0.5,
    sides: [
      {
        name: "Wadala East & Bhakti Park",
        places: ["Wadala Truck Terminal", "Bhakti Park", "Antop Hill", "Wadala Monorail", "Barkat Ali Naka", "PIN 400037"],
      },
      {
        name: "Wadala West & GTB Nagar",
        places: ["Wadala Road", "GTB Nagar (Sion Koliwada)", "Five Gardens border", "R. A. Kidwai Road", "Sahakar Nagar", "PIN 400031"],
      },
    ],
    localContent: [
      "Wadala and GTB Nagar sit along the Harbour Line and Monorail corridor, combining Wadala Truck Terminal, transport godowns and port-linked logistics yards with large residential complexes in Bhakti Park, Antop Hill, R. A. Kidwai Road and Sion Koliwada.",
      "Transport yards and godowns around Wadala Truck Terminal generate pallets, cartons (gatta), empty drums, heavy iron parts (loha / lokhand), lead-acid batteries and steel racking. Residential complexes across Wadala West, Bhakti Park and GTB Nagar regularly book home scrap pickups, flat clearances, old ACs and society raddi drives.",
      "Located right next to Mahim and Dadar, our team reaches Wadala and GTB Nagar quickly for transparent digital weighing and same-day or next-day collection.",
    ],
    faqs: [
      {
        question: "Do you pick up godown and transport scrap near Wadala Truck Terminal?",
        answer:
          "Yes. We buy iron, steel racking, drums, cartons, old batteries and logistics scrap from godowns and yards around Wadala Truck Terminal.",
      },
      {
        question: "Do you serve Bhakti Park, Antop Hill and GTB Nagar residential societies?",
        answer:
          "Yes. We handle individual flat clearances, old ACs/appliances and housing society scrap drives across Wadala and GTB Nagar.",
      },
    ],
    seoTitle: "Scrap Dealer & Kabadiwala in Wadala & GTB Nagar, Mumbai",
    seoDescription:
      "Bulk scrap buyer & kabadiwala in Wadala, Bhakti Park, Antop Hill & GTB Nagar (400031/400037). Truck terminal godowns, home pickup, ACs, loha, raddi.",
  },
  {
    ...base,
    slug: "chunabhatti-tilak-nagar",
    name: "Chunabhatti & Tilak Nagar",
    station: "Chunabhatti / Tilak Nagar",
    zone: "Harbour Line",
    order: 0.8,
    sides: [
      {
        name: "Chunabhatti & Everard Nagar",
        places: ["Chunabhatti", "Everard Nagar", "Swadeshi Mill Compound", "Priyadarshini / EEH", "Sion–Chunabhatti Connector", "PIN 400022"],
      },
      {
        name: "Tilak Nagar & Shell Colony",
        places: ["Tilak Nagar", "Shell Colony", "Sahakar Nagar (Chembur)", "Pestom Sagar", "L. T. Terminus approach", "PIN 400089"],
      },
    ],
    localContent: [
      "Chunabhatti and Tilak Nagar connect Sion and Chembur along the Harbour Line and the Eastern Express Highway, mixing older MHADA/society buildings going into redevelopment with commercial premises around Swadeshi Mill Compound and the BKC–Chunabhatti Connector.",
      "Redevelopment of older buildings in Tilak Nagar, Shell Colony and Everard Nagar produces steady demand for complete flat clearances — grills, gates, steel almirahs, wooden furniture, ACs, wiring, brass/steel utensils and paper raddi — while offices and warehouses add cartons and IT scrap.",
      "Direct access off the Eastern Express Highway and Sion–Chunabhatti Connector makes pickup fast and convenient for both small home lots and multi-flat clearances.",
    ],
    faqs: [
      {
        question: "Our Tilak Nagar or Shell Colony building is going for redevelopment. Can you clear multiple flats?",
        answer:
          "Yes. We handle single flats as well as bulk multi-flat clearances, buying furniture, grills, gates, appliances and raddi in one coordinated pickup.",
      },
      {
        question: "Do you collect from Swadeshi Mill Compound and Everard Nagar in Chunabhatti?",
        answer:
          "Yes. Send your location and photos of the material on WhatsApp for a quick quotation and pickup slot.",
      },
    ],
    seoTitle: "Scrap Buyer & Bhangarwala in Chunabhatti & Tilak Nagar",
    seoDescription:
      "Scrap dealer & kabadiwala in Chunabhatti, Everard Nagar, Tilak Nagar & Shell Colony (400022/400089). Redevelopment flat clearance, loha, AC, raddi.",
  },
];
