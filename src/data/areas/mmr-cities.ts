import type { City, Locality } from "@/types/location";

/**
 * Thane, Navi Mumbai and Bhiwandi. Coverage confirmed by the owner on
 * 2026-12-03 ("our team works there too").
 *
 * Content describes the areas and how collection works there. No claims about
 * past jobs, clients, prices or minimum quantities.
 */

export const thane: City = {
  slug: "thane",
  name: "Thane",
  state: "Maharashtra",
  serviceCoverageStatus: "confirmed",
  description:
    "Scrap buyer and clearance service in Thane — Wagle Estate units, Ghodbunder Road societies, offices and shops near Thane station. WhatsApp photos for a quotation.",
  localContent: [
    "Shree Hanuman Mart collects scrap and clears premises in Thane as well as Mumbai. Thane mixes three very different kinds of place within a few kilometres: the Wagle Estate industrial belt, the old town and markets around Thane station, and the high-rise township along Ghodbunder Road.",
    "Each of them produces a different mix. Industrial units in Wagle Estate and along the Eastern Express Highway sell metal offcuts, old machinery, electrical panels, drums and packaging. Shops and offices near the station clear racks, counters, furniture and paper records. The large societies on Ghodbunder Road produce flat clearances, old appliances and building-wide raddi drives.",
    "Thane is a separate city from Mumbai, so tell us the exact location and PIN code when you enquire. We plan the vehicle and the day around the quantity and access, whether that is a society gate pass, a goods lift or a loading bay in an industrial estate.",
  ],
  coveredAreas: ["Thane West", "Thane East (Kopri)", "Wagle Estate", "Ghodbunder Road", "Majiwada and Kolshet"],
  localFaqs: [
    {
      question: "Do you really come to Thane from Mahim?",
      answer:
        "Yes. Our shop is in Mahim (West), and our team collects in Thane too. Send photos, the quantity and your PIN code on WhatsApp, and we will confirm the pickup day.",
    },
    {
      question: "Can you clear a flat in a Ghodbunder Road society?",
      answer:
        "Yes. Tell us the society name, tower, floor and the society's rules for service lifts and moving material, and the clearance is planned around them.",
    },
    {
      question: "Do you buy machinery and metal scrap from Wagle Estate units?",
      answer:
        "Yes. Share photos of the machines or the scrap, an approximate weight and the loading access at your unit, and we will send a quotation.",
    },
  ],
  published: true,
};

export const naviMumbai: City = {
  slug: "navi-mumbai",
  name: "Navi Mumbai",
  state: "Maharashtra",
  serviceCoverageStatus: "confirmed",
  description:
    "Scrap buyer in Navi Mumbai — Vashi, the TTC industrial area, Nerul, Belapur, Kharghar and Taloja. Factory, office, shop and flat clearance. WhatsApp for a quotation.",
  localContent: [
    "Navi Mumbai is a planned city, and its layout shapes the kind of scrap it produces. Residential nodes such as Vashi, Nerul, Belapur and Kharghar are built in numbered sectors with large housing societies. Commercial towers and markets sit around the stations. The Thane–Belapur (TTC) industrial area, running from Turbhe to Rabale, and Taloja further south are full of factories and warehouses.",
    "From the industrial areas we buy metal scrap, machinery, electrical and cable scrap, drums, pallets and packaging. From offices and IT parks we clear workstations, chairs, ACs and old files. From homes and societies we take raddi, appliances, furniture and complete flat clearances.",
    "Sector numbers make Navi Mumbai addresses easy to find. Send the node, sector, building name and PIN code with your photos, and mention any society or factory gate rules, so the vehicle and loading time are fixed before collection day.",
  ],
  coveredAreas: ["Vashi", "TTC industrial area (Turbhe to Rabale)", "Airoli and Ghansoli", "Nerul and Belapur", "Kharghar and Taloja"],
  localFaqs: [
    {
      question: "Which parts of Navi Mumbai do you cover?",
      answer:
        "Vashi, Sanpada, the TTC industrial area from Turbhe to Rabale, Airoli, Ghansoli, Koparkhairane, Nerul, Seawoods, CBD Belapur, Kharghar and Taloja. For other nodes, send your PIN code and we will confirm.",
    },
    {
      question: "Can you collect from a factory in the TTC MIDC area?",
      answer:
        "Yes. Tell us the plot or unit, what the scrap is and roughly how much there is, and any gate-pass or security process at the factory.",
    },
    {
      question: "Do you buy raddi and old appliances from Navi Mumbai homes?",
      answer:
        "Yes. Send photos on WhatsApp with your sector and building name. Material is weighed in front of you and paid for on the spot.",
    },
  ],
  published: true,
};

export const bhiwandi: City = {
  slug: "bhiwandi",
  name: "Bhiwandi",
  state: "Maharashtra",
  serviceCoverageStatus: "confirmed",
  description:
    "Scrap buyer and godown clearance in Bhiwandi — warehouse scrap, pallets, cartons, stretch film, racking and powerloom scrap. Send photos on WhatsApp for a quotation.",
  localContent: [
    "Bhiwandi is the warehousing centre of the Mumbai region. Long rows of godowns and logistics parks line the Mumbai–Nashik highway and the villages around it, such as Mankoli, Vadpe, Dapode, Kalher, Purna and Rahnal, and the town itself is known for its powerloom textile units.",
    "Warehouses produce a steady flow of scrap that takes up valuable floor space: damaged cartons, stretch film and plastic wrap, wooden and plastic pallets, broken racking, strapping and old material-handling equipment. Godowns that are being vacated or re-let need a complete clearance before handover. Powerloom units sell old looms, motors, iron parts and yarn cones.",
    "Most Bhiwandi godowns are easy to reach with larger vehicles, which makes bulk loading simpler, but many compounds have their own security and gate rules. Send the godown location, photos and an idea of the quantity, and we will plan the vehicle and labour for the job.",
  ],
  coveredAreas: ["Bhiwandi town", "Mankoli and Vadpe", "Dapode and Kalher", "Purna and Rahnal", "Mumbai–Nashik highway godowns"],
  localFaqs: [
    {
      question: "Do you clear complete godowns in Bhiwandi?",
      answer:
        "Yes. For a full godown clearance, send photos of each section, the size of the godown and the date by which it has to be empty. We quote for the material we buy and the clearance work together.",
    },
    {
      question: "Do you buy pallets, cartons and plastic film from warehouses?",
      answer:
        "Yes. Cartons, stretch film, plastic and wooden pallets, strapping and broken racking can all go in one pickup. Tell us roughly how much there is and how often it builds up.",
    },
    {
      question: "Do you buy old powerloom machines?",
      answer:
        "Yes. Share photos of the looms and motors and the number of machines, and we will send a quotation for them as scrap or as working equipment.",
    },
  ],
  published: true,
};

const thaneBase = { citySlug: "thane", coverageConfirmed: true, published: true } as const;
const nmBase = { citySlug: "navi-mumbai", coverageConfirmed: true, published: true } as const;

export const mmrLocalities: Locality[] = [
  /* -------------------------------- Thane -------------------------------- */
  {
    ...thaneBase,
    slug: "thane-station",
    name: "Thane Station Area",
    station: "Thane",
    zone: "Thane",
    order: 1,
    form: "property",
    sides: [
      { name: "West", places: ["Naupada", "Gokhale Road", "Ram Maruti Road", "Jambli Naka market", "Talao Pali", "PIN 400602"] },
      { name: "East", places: ["Kopri", "Chendani Koliwada", "Thane East station road", "PIN 400603"] },
    ],
    localContent: [
      "The streets around Thane station are the old heart of the city. Naupada, Gokhale Road and Ram Maruti Road are packed with shops, clinics, coaching classes and small offices, Jambli Naka is the main market, and older residential buildings fill the lanes around Talao Pali. On the east side, Kopri and Chendani Koliwada are older neighbourhoods close to the station.",
      "Here the scrap mostly comes from shops being renovated or closed, offices moving out, and homes being cleared before sale, renovation or redevelopment: racks, counters, steel cupboards, appliances, old wiring and plenty of raddi.",
      "Parking near the station and the market is tight during the day. Tell us the nearest landmark and whether a tempo can stop outside, and we will pick a time when loading is quick.",
    ],
    faqs: [
      {
        question: "Can you pick up from a shop near Jambli Naka market?",
        answer:
          "Yes. Market lanes are easiest early in the morning or after closing time. Tell us the shop name and landmark and we will plan the pickup outside peak hours.",
      },
    ],
    seoTitle: "Scrap Dealer near Thane Station — Naupada, Gokhale Road, Kopri",
    seoDescription:
      "Scrap buyer near Thane station: Naupada, Gokhale Road, Ram Maruti Road, Jambli Naka and Kopri. Shop, office and flat clearance. WhatsApp photos for pickup.",
  },
  {
    ...thaneBase,
    slug: "wagle-estate",
    name: "Wagle Estate",
    station: "Thane",
    zone: "Thane",
    order: 2,
    sides: [
      { name: "Industrial estate", places: ["Wagle Industrial Estate", "Road No. 16 area", "Kisan Nagar", "Padwal Nagar", "PIN 400604"] },
      { name: "Nearby", places: ["Teen Hath Naka", "Lokmanya Nagar", "Eastern Express Highway side"] },
    ],
    localContent: [
      "Wagle Estate is Thane's main industrial estate, a grid of factories, workshops, warehouses and newer office buildings between Teen Hath Naka and the hills. Engineering, fabrication, printing, packaging and electrical units sit next to IT offices that have replaced some of the older plants, with workers' housing in Kisan Nagar and Padwal Nagar around them.",
      "Factories and workshops here sell MS and stainless offcuts, turnings, old machines, motors, electrical panels, cable, drums and pallets. Offices in the converted buildings clear workstations, chairs, ACs and IT equipment when they shift or refit.",
      "Most units have a loading area, so larger vehicles can usually come inside. Share the unit name, the gate timings and whether a forklift or loading help is available, and the pickup is planned for a single visit where possible.",
    ],
    faqs: [
      {
        question: "Can you set up a regular pickup for a factory in Wagle Estate?",
        answer:
          "Yes. If your unit produces scrap every week or month, tell us the usual quantity and we can agree a regular collection instead of one-off sales.",
      },
      {
        question: "Do you take old machines that do not work?",
        answer:
          "Yes. Non-working machines are bought for their metal. Share photos and the approximate size or weight of each machine for a quotation.",
      },
    ],
    seoTitle: "Industrial Scrap Buyer in Wagle Estate, Thane",
    seoDescription:
      "Industrial scrap buyer in Wagle Estate, Thane: metal offcuts, turnings, old machines, motors, cable and drums. Factory and office clearance. WhatsApp for a quote.",
  },
  {
    ...thaneBase,
    slug: "ghodbunder-road",
    name: "Ghodbunder Road",
    station: "Thane",
    zone: "Thane",
    order: 3,
    form: "property",
    sides: [
      { name: "South (near Thane city)", places: ["Majiwada", "Kapurbawdi", "Balkum", "Kolshet Road", "Manpada", "PIN 400607 / 400610"] },
      { name: "North (towards Gaimukh)", places: ["Hiranandani Estate", "Waghbil", "Kasarvadavali", "Owale", "PIN 400615"] },
    ],
    localContent: [
      "Ghodbunder Road is Thane's newer side: a long highway from Majiwada towards Gaimukh lined with large gated townships and towers, malls, schools and office parks. Kolshet Road and Balkum, once industrial, now have more housing than factories, and Hiranandani Estate, Manpada and Kasarvadavali are big residential areas.",
      "Most work here comes from homes and societies: flat clearances when families shift, old ACs, fridges and washing machines after an upgrade, furniture, and raddi drives for a whole society. Offices in the business parks add workstation and IT clearances.",
      "Gated societies usually need the resident to inform the security desk, and many allow service lifts only at fixed times. Send the society name, tower and floor, and we will come in the permitted slot.",
    ],
    faqs: [
      {
        question: "Can our society on Ghodbunder Road organise a scrap drive?",
        answer:
          "Yes. The committee picks a date and a place such as the parking area, residents bring their material down, and each flat's material is weighed separately.",
      },
    ],
    seoTitle: "Scrap Buyer on Ghodbunder Road, Thane — Manpada, Hiranandani Estate",
    seoDescription:
      "Scrap buyer on Ghodbunder Road, Thane: Majiwada, Kolshet, Manpada, Hiranandani Estate, Kasarvadavali. Flat clearance, ACs, raddi, society scrap drives.",
  },

  /* ----------------------------- Navi Mumbai ----------------------------- */
  {
    ...nmBase,
    slug: "vashi",
    name: "Vashi & Sanpada",
    station: "Vashi",
    zone: "Navi Mumbai",
    order: 1,
    form: "property",
    sides: [
      { name: "Vashi", places: ["Vashi sectors 1–30", "Vashi station area", "Palm Beach Road", "Inorbit area", "PIN 400703"] },
      { name: "Sanpada & APMC", places: ["Sanpada", "APMC market (Turbhe side)", "Juinagar", "PIN 400705"] },
    ],
    localContent: [
      "Vashi was the first node of Navi Mumbai and is still its busiest commercial centre. Office towers stand around Vashi station, shops and showrooms fill the sector markets, and large housing societies spread across the numbered sectors and towards Palm Beach Road. Next door, Sanpada is mostly residential, and the APMC wholesale markets bring a constant flow of traders and transport.",
      "Scrap here comes from office shifts and refits near the station, shop renovations and closures in the sector markets, home clearances in the societies, and cartons, crates and packaging from traders around APMC.",
      "Sector numbers make addresses easy, but parking near the station and markets is limited at peak hours. Tell us the sector, building and the best time for a tempo to stop, and we will plan the visit for quick loading.",
    ],
    faqs: [
      {
        question: "Do you take cartons and packaging from traders near APMC?",
        answer:
          "Yes. Cartons, plastic crates, sacks and packaging can be collected together. Tell us roughly how much builds up each week if you want a regular pickup.",
      },
    ],
    seoTitle: "Scrap Dealer in Vashi & Sanpada, Navi Mumbai",
    seoDescription:
      "Scrap dealer in Vashi and Sanpada, Navi Mumbai: office and shop clearance, home scrap, raddi, ACs and APMC packaging. Send photos on WhatsApp for a quote.",
  },
  {
    ...nmBase,
    slug: "ttc-industrial-area",
    name: "TTC Industrial Area (Turbhe to Rabale)",
    station: "Turbhe / Rabale",
    zone: "Navi Mumbai",
    order: 2,
    sides: [
      { name: "South (Turbhe–Pawne)", places: ["Turbhe MIDC", "Pawne", "Khairane", "Koparkhairane", "PIN 400705 / 400709"] },
      { name: "North (Mahape–Rabale)", places: ["Mahape", "Ghansoli", "Rabale MIDC", "Airoli", "PIN 400701 / 400708"] },
    ],
    localContent: [
      "The Thane–Belapur (TTC) industrial area runs along Thane–Belapur Road from Turbhe to Rabale and Airoli. It holds chemical, engineering, pharmaceutical, plastics and packaging units, many warehouses, and in Mahape and Airoli a large number of IT and office parks that have come up on former industrial plots.",
      "Factories here sell metal scrap, turnings, old machines, pumps, motors, cable, electrical panels and drums, and warehouses clear pallets, cartons and racking. The IT parks produce office clearances: workstations, chairs, ACs, UPS units and IT equipment.",
      "Chemical and pharmaceutical units often have strict safety and gate-pass rules. Mention them in your enquiry, and tell us if any drums or containers held chemicals, so we can confirm what we can take before the pickup.",
    ],
    faqs: [
      {
        question: "Do you take drums that held chemicals?",
        answer:
          "Tell us what the drums held. Empty, cleaned drums are bought as metal or plastic scrap. Containers with hazardous residue may need a separate authorised channel, and we will say so clearly.",
      },
      {
        question: "Can you clear an office in a Mahape or Airoli IT park?",
        answer:
          "Yes. Share the building, floor and the park's rules on goods lifts and work timings, and the clearance is planned around them, including weekends if the park allows.",
      },
    ],
    seoTitle: "Industrial Scrap Buyer in TTC MIDC — Turbhe, Mahape, Rabale",
    seoDescription:
      "Industrial scrap buyer in the TTC MIDC area, Navi Mumbai: Turbhe, Pawne, Mahape, Rabale, Airoli. Metal, machines, cable, drums, office and godown clearance.",
  },
  {
    ...nmBase,
    slug: "nerul-belapur",
    name: "Nerul, Seawoods & Belapur",
    station: "Nerul / CBD Belapur",
    zone: "Navi Mumbai",
    order: 3,
    form: "property",
    sides: [
      { name: "Nerul & Seawoods", places: ["Nerul East and West", "Seawoods", "Darave", "Karave", "PIN 400706"] },
      { name: "CBD Belapur", places: ["CBD Belapur sectors", "Belapur station complex", "Konkan Bhavan area", "PIN 400614"] },
    ],
    localContent: [
      "Nerul and Seawoods are large residential nodes with colleges, hospitals and a busy station mall, while CBD Belapur is Navi Mumbai's administrative centre, with government offices around Konkan Bhavan, corporate offices near the station and residential sectors climbing the hill.",
      "Homes and societies here produce flat clearances, old appliances, furniture and raddi, and colleges, hospitals and offices clear furniture, ACs, computers and paper records when they refit. Shops in the sector markets add racks and fixtures when they renovate.",
      "Many buildings in Belapur are on slopes, and some older societies have no lift. Tell us the floor and whether there is a lift, so the right number of people come for loading.",
    ],
    faqs: [
      {
        question: "Can you clear furniture and computers from an office in CBD Belapur?",
        answer:
          "Yes. Send a list or photos of the furniture and IT equipment. Please wipe or remove storage drives before handover; we will tell you clearly what we can take as e-waste.",
      },
    ],
    seoTitle: "Scrap Buyer in Nerul, Seawoods & CBD Belapur, Navi Mumbai",
    seoDescription:
      "Scrap buyer in Nerul, Seawoods and CBD Belapur: flat clearance, old ACs, furniture, raddi, office and college clearance. WhatsApp your sector and photos.",
  },
  {
    ...nmBase,
    slug: "kharghar-taloja",
    name: "Kharghar & Taloja",
    station: "Kharghar",
    zone: "Navi Mumbai",
    order: 4,
    sides: [
      { name: "Kharghar", places: ["Kharghar sectors", "Kharghar station area", "Utsav Chowk", "Central Park area", "PIN 410210"] },
      { name: "Taloja", places: ["Taloja MIDC", "Taloja Phase 1 and 2", "Pendhar", "PIN 410208"] },
    ],
    localContent: [
      "Kharghar is one of the newest and largest residential nodes of Navi Mumbai, with tall housing societies across its sectors, educational institutes and a growing number of shops. Just beyond it, Taloja MIDC is one of the biggest industrial areas in the region, with steel, chemical, pharmaceutical, plastics and food-processing plants.",
      "From Kharghar the work is mainly home and society scrap: flat clearances, appliances, furniture and raddi drives. From Taloja it is heavy industrial scrap: steel and iron offcuts, structural scrap, old machinery, motors, cable, drums and pallets, often in large quantities.",
      "Taloja factories usually have weighbridges, loading bays and strict gate-pass procedures. Share the plant name, the material and its approximate weight, and any safety requirements, so the right vehicle is sent.",
    ],
    faqs: [
      {
        question: "Do you buy heavy steel scrap from Taloja MIDC plants?",
        answer:
          "Yes. Share photos, the type of steel or iron and the approximate weight. For large lots, the material can be weighed on the plant's weighbridge if it has one.",
      },
      {
        question: "Can a Kharghar society book a scrap drive?",
        answer:
          "Yes. The committee fixes a date and a spot, residents bring their material down, and each flat's material is weighed separately.",
      },
    ],
    seoTitle: "Scrap Dealer in Kharghar & Taloja MIDC, Navi Mumbai",
    seoDescription:
      "Scrap dealer in Kharghar and Taloja MIDC: heavy steel and iron scrap, machinery, drums, cable, plus flat clearance and society scrap drives in Kharghar.",
  },
];
