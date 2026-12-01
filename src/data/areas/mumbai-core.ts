import type { Locality } from "@/types/location";

/**
 * Mumbai core service area — Western Line, Lower Parel to Khar Road.
 * Featured: listed first on the homepage and Mumbai page, highest sitemap
 * priority. Coverage confirmed by the owner on 2026-11-30.
 */
export const mumbaiCoreLocalities: Locality[] = [
  {
    citySlug: "mumbai",
    slug: "lower-parel",
    featured: true,
    name: "Lower Parel",
    station: "Lower Parel",
    zone: "Western Line",
    order: 1,
    sides: [
      { name: "West", places: ["Kamala Mills compound", "Senapati Bapat Marg", "Ganpatrao Kadam Marg", "Phoenix Mills compound", "Todi Mill compound", "Mathuradas Mills compound", "Raghuvanshi Mills compound"] },
      { name: "East", places: ["N. M. Joshi Marg", "Delisle Road", "Lower Parel bridge area"] },
    ],
    localContent: [
      "Lower Parel grew around Mumbai's textile mills. Many former mill compounds — Kamala Mills, Phoenix Mills, Todi Mills — now hold corporate offices, studios, restaurants and retail, alongside the office towers on Senapati Bapat Marg and Ganpatrao Kadam Marg.",
      "Most scrap here comes from offices and commercial fit-outs: workstations, chairs, steel storage, glass and aluminium partitions, false-ceiling grids, air conditioners, cabling and IT equipment replaced during refits, downsizing or office moves. Restaurants and retail units add kitchen stainless steel, display fixtures and packaging.",
      "Office towers and mill compounds usually control goods-lift timings, loading bays and contractor entry. Share your building management's rules when you enquire, so removal can be planned around them — including after office hours where the building requires it.",
    ],
    faqs: [
      {
        question: "Our office tower only allows goods-lift use after hours. Can you work around that?",
        answer:
          "Tell us the permitted timings and any permit or gate-pass process. The clearance is planned around the building's rules before a date is fixed.",
      },
      {
        question: "Can you take old computers from an office clearance in Lower Parel?",
        answer:
          "IT equipment is e-waste and is covered by India's E-Waste Rules. Wipe or remove drives first, list the equipment in your enquiry, and we will confirm clearly what we can take.",
      },
    ],
    coverageConfirmed: true,
    published: true,
    seoTitle: "Scrap Dealer in Lower Parel, Mumbai — Office & Bulk Scrap",
    seoDescription:
      "Bulk scrap dealer and office clearance in Lower Parel — Kamala Mills, Senapati Bapat Marg, N. M. Joshi Marg. Furniture, AC, cabling, metal. Quote on WhatsApp.",
  },
  {
    citySlug: "mumbai",
    slug: "prabhadevi",
    featured: true,
    form: "property",
    name: "Prabhadevi",
    station: "Prabhadevi (formerly Elphinstone Road)",
    zone: "Western Line",
    order: 2,
    sides: [
      { name: "West", places: ["Appasaheb Marathe Marg", "Kakasaheb Gadgil Marg", "Siddhivinayak temple area", "Senapati Bapat Marg (Prabhadevi side)", "Veer Savarkar Marg (Prabhadevi)", "Ravindra Natya Mandir area", "Century Bazaar area"] },
      { name: "East", places: ["Parel side of the station", "Elphinstone bridge area"] },
    ],
    localContent: [
      "Prabhadevi — the station was called Elphinstone Road until 2018 — sits between Lower Parel and Dadar. It combines residential buildings around Appasaheb Marathe Marg and Kakasaheb Gadgil Marg with office towers towards Senapati Bapat Marg, and connects across the railway to Parel on the east.",
      "Enquiries here are typically a mix of residential and commercial: flats being emptied before a sale or redevelopment, old furniture, appliances and newspapers from storerooms, and office floors being refitted or vacated. Older buildings often hold metal fixtures — grills, gates, water tanks and pipes — that are replaced during repairs.",
      "Housing societies in the area often set rules on working hours, lift use and where vehicles may stand. Share these when you enquire so the visit is planned properly.",
    ],
    faqs: [
      {
        question: "Our building is going for redevelopment. Can you clear several flats together?",
        answer:
          "Yes, enquiries covering several flats or a whole building can be quoted together. Share the number of flats, what remains in them and the date by which the building must be vacated.",
      },
      {
        question: "Do you collect hospital or clinic waste from the Parel side?",
        answer:
          "No. Biomedical waste is regulated under the Bio-Medical Waste Management Rules, 2016 and must go to an authorised treatment facility. We can quote for non-clinical items such as old furniture, steel racks and general metal scrap.",
      },
    ],
    coverageConfirmed: true,
    published: true,
    seoTitle: "Scrap Dealer in Prabhadevi, Mumbai — Flat & Office Clearance",
    seoDescription:
      "Scrap dealer in Prabhadevi (Elphinstone Road) for flats, offices and storerooms — bhangar, raddi, furniture and metal. Share photos on WhatsApp for a quote.",
  },
  {
    citySlug: "mumbai",
    slug: "dadar",
    featured: true,
    name: "Dadar",
    station: "Dadar",
    zone: "Western Line",
    order: 3,
    sides: [
      { name: "West", places: ["Ranade Road", "Gokhale Road", "Shivaji Park", "Dadar flower market area", "Portuguese Church area", "Kabutar Khana", "N. C. Kelkar Road", "Dadar Chowpatty side"] },
      { name: "East", places: ["Hindmata", "Dadar TT", "Naigaon", "Dr. Ambedkar Road", "Hindu Colony", "Parsi Colony"] },
    ],
    localContent: [
      "Dadar is one of Mumbai's busiest junctions and shopping districts, served by both the Western and Central lines. Dadar West has dense retail streets around Ranade Road and Gokhale Road and residential neighbourhoods towards Shivaji Park; Dadar East includes the Hindmata cloth market area, Dadar TT and Naigaon.",
      "Much of the scrap in Dadar comes from shops and small businesses: shop closures and renovations, godowns and lofts above or behind shops filled with old stock, cartons and racks, and small offices. Older residential buildings add room and storeroom clearances — furniture, appliances, newspapers and household metal.",
      "Access is the main planning point here. Market lanes are crowded and narrow, and loading is often only practical early in the day or outside peak hours. Tell us the exact access when you enquire so a suitable vehicle and timing are chosen.",
    ],
    faqs: [
      {
        question: "Our shop is in a crowded market lane. How will collection work?",
        answer:
          "Share the lane, the nearest point a vehicle can stop and the market's loading rules. Collection is planned with a suitably sized vehicle and at a time when loading is allowed.",
      },
      {
        question: "We have a loft and godown full of old stock and cartons. Can you clear it?",
        answer:
          "Yes. Send photos of the loft or godown and list what is inside. We quote for the recyclable material and the clearance, and point out anything we cannot take.",
      },
    ],
    coverageConfirmed: true,
    published: true,
    seoTitle: "Scrap Dealer in Dadar — Shop, Godown & Room Clearance",
    seoDescription:
      "Bulk scrap dealer in Dadar East and West — shops, godowns and lofts around Hindmata, Ranade Road and Dadar TT. Bhangar and raddi bought. Quote on WhatsApp.",
  },
  {
    citySlug: "mumbai",
    slug: "matunga",
    featured: true,
    form: "property",
    name: "Matunga",
    station: "Matunga Road",
    zone: "Western Line",
    order: 4,
    sides: [
      { name: "West", places: ["Matunga Road station area", "Senapati Bapat Marg (Matunga side)", "Matunga West residential lanes"] },
      { name: "East", places: ["Matunga Labour Camp", "Dharavi border"] },
      { name: "East (Matunga station, Central line)", places: ["King's Circle", "Telang Road", "Matunga market", "Five Gardens area"] },
    ],
    localContent: [
      "Matunga Road station serves the western side of Matunga — a largely residential area of older housing societies and low-rise buildings — with Matunga Labour Camp and the edge of Dharavi on its eastern side.",
      "Because so much of the area is residential, enquiries usually involve homes: storerooms and lofts, flats being emptied before a sale or tenancy, and buildings vacating for redevelopment. Typical lots include old furniture, appliances such as refrigerators and washing machines, newspapers and books, and metal fittings removed during repairs. Small workshops and units towards Dharavi produce metal and plastic scrap.",
      "Many buildings here have no lift or only a small one, so mention the floor and stair access when you enquire. It changes the labour needed and the time a clearance takes.",
    ],
    faqs: [
      {
        question: "Our building has no lift. Can you still clear a flat on an upper floor?",
        answer:
          "Yes. Mention the floor and the staircase width when you enquire, and the labour is planned accordingly in the quotation.",
      },
      {
        question: "Is a single storeroom worth a visit?",
        answer:
          "Send photos. If it includes appliances, furniture or a good amount of metal or paper, it usually is. We will tell you honestly if the quantity is too small.",
      },
    ],
    coverageConfirmed: true,
    published: true,
    seoTitle: "Scrap Dealer in Matunga, Mumbai — Home & Building Clearance",
    seoDescription:
      "Scrap dealer in Matunga West and Matunga Labour Camp — flats, storerooms and buildings vacating for redevelopment. Old furniture, appliances, raddi, metal.",
  },
  {
    citySlug: "mumbai",
    slug: "mahim",
    featured: true,
    name: "Mahim",
    station: "Mahim Junction",
    zone: "Western Line",
    order: 5,
    sides: [
      { name: "West", places: ["Mogal Lane (our shop)", "Lady Jamshedji Road", "Mahim Causeway", "Mori Road", "Mahim market area", "Mahim Dargah area", "Mahim Koliwada", "Shitaladevi Temple Road"] },
      { name: "East", places: ["Dharavi", "Mahim–Sion Link Road", "Dharavi industrial compounds", "90 Feet Road (Dharavi)"] },
    ],
    localContent: [
      "Mahim Junction sits where the Western and Harbour lines meet. Mahim West is a mix of residential buildings, markets and small businesses along Lady Jamshedji Road, Mori Road and towards Mahim Causeway. To the east lies Dharavi, one of Mumbai's best-known clusters of small-scale manufacturing and recycling — leather, garments, plastics, metalwork and more.",
      "That mix shapes the scrap: small manufacturing units generate metal offcuts, plastic, cartons and worn machinery on a regular basis, while shops and homes in Mahim West produce shop-fit and household clearances.",
      "Units that produce scrap every week often benefit from a regular pickup rather than occasional one-off sales. Share your approximate weekly or monthly output when you enquire.",
      "Mahim is home ground for us: our shop, Shree Hanuman Metal & Paper Mart, has been on Mogal Lane in Mahim West, opposite United Industrial Estate, since 1998. You are welcome to visit or call before booking a pickup.",
    ],
    faqs: [
      {
        question: "We run a small manufacturing unit. Can you pick up scrap regularly?",
        answer:
          "Yes, we can discuss a schedule based on the materials you generate and how much space you have to store scrap between pickups.",
      },
      {
        question: "Can you buy sorted plastic scrap from our unit?",
        answer:
          "Yes. Tell us the type of plastic, whether it is clean and sorted, and the approximate quantity. Sorted plastic is valued better than mixed.",
      },
    ],
    coverageConfirmed: true,
    published: true,
    seoTitle: "Scrap Dealer in Mahim (W) Since 1998 — Mahim & Dharavi Scrap",
    seoDescription:
      "Scrap dealer for Mahim and Dharavi — metal offcuts, plastic, cartons and machinery from small units, plus shop and home clearance. Regular pickups available.",
  },
  {
    citySlug: "mumbai",
    slug: "bandra",
    featured: true,
    name: "Bandra",
    station: "Bandra",
    zone: "Western Line",
    order: 6,
    sides: [
      { name: "West", places: ["Hill Road", "Linking Road", "Turner Road", "Pali Hill", "Bandstand", "Carter Road", "Chapel Road and Ranwar", "Mount Mary area", "Bandra Reclamation"] },
      { name: "East", places: ["Bandra Kurla Complex (BKC)", "Kherwadi", "Kalanagar", "Government Colony"] },
    ],
    localContent: [
      "Bandra spans two very different areas. Bandra East includes Bandra Kurla Complex, one of Mumbai's main business districts, with corporate offices, banks and institutions, alongside Kherwadi, Kalanagar and Government Colony. Bandra West is residential and retail — Hill Road, Linking Road, Turner Road, Pali Hill and Bandstand — with shops, restaurants and many older bungalows and buildings.",
      "In BKC the work is mostly office clearance: workstations, chairs, storage, partitions, air conditioners, cabling and IT equipment when floors are refitted or vacated. In Bandra West it is shop and restaurant fit-outs — display fixtures, aluminium frames, kitchen stainless steel — and residential clearances, including properties going for redevelopment.",
      "BKC buildings typically require advance gate passes and allot fixed slots for goods movement, so share your building's process early. In Bandra West, parking and lane access decide the vehicle and timing.",
    ],
    faqs: [
      {
        question: "Our BKC office needs gate passes for contractors. Is that a problem?",
        answer:
          "No. Share the documents and details your building requires and the permitted slot, and the clearance is scheduled once access is arranged.",
      },
      {
        question: "We are closing a restaurant in Bandra West. What can you take?",
        answer:
          "Stainless steel kitchen equipment, metal racks, aluminium frames, furniture and electricals can be quoted together. Send photos of the kitchen and dining area.",
      },
    ],
    coverageConfirmed: true,
    published: true,
    seoTitle: "Scrap Dealer in Bandra & BKC — Office, Shop, Home Clearance",
    seoDescription:
      "Scrap dealer in Bandra: office clearance in BKC, shop and restaurant clearance on Linking Road and Hill Road, home clearances in Bandra West. Quote on WhatsApp.",
  },
  {
    citySlug: "mumbai",
    slug: "khar",
    featured: true,
    form: "property",
    name: "Khar",
    station: "Khar Road",
    zone: "Western Line",
    order: 7,
    sides: [
      { name: "West", places: ["Linking Road (Khar)", "Khar Danda", "S. V. Road (Khar)", "Khar residential roads", "Khar Gymkhana area", "Pali Mala Road"] },
      { name: "East", places: ["Golibar", "Khar East station area", "Nirmal Nagar"] },
    ],
    localContent: [
      "Khar Road station serves Khar West — residential roads, bungalows and buildings, with shopping along Linking Road and S. V. Road, and the fishing village of Khar Danda towards the sea — and Khar East around Golibar.",
      "Redevelopment is a large part of the work here. When an older bungalow or building is vacated, everything inside has to go: furniture, appliances, household metal, grills, gates and water tanks. Once construction starts, sites produce recyclable steel, pipes and fittings, which are bought separately from debris. Shops along Linking Road add fixture and stock clearances during renovations.",
      "For a building being vacated, share the handover date to the developer when you enquire, so the clearance can be planned in time.",
    ],
    faqs: [
      {
        question: "Our bungalow is being handed to a developer. Can you clear it before the deadline?",
        answer:
          "Yes. Send photos of each room and the handover date. The clearance is planned backwards from that date.",
      },
      {
        question: "Do you take construction debris from redevelopment sites?",
        answer:
          "No. We buy recyclable scrap such as steel, pipes and fittings. Concrete, brick and mixed debris are construction and demolition waste and are handled under separate rules.",
      },
    ],
    coverageConfirmed: true,
    published: true,
    seoTitle: "Scrap Dealer in Khar, Mumbai — Bungalow & Shop Clearance",
    seoDescription:
      "Scrap dealer in Khar West and Khar East — bungalow and building clearance before redevelopment, shop clearance on Linking Road, bulk bhangar and metal.",
  },
];
