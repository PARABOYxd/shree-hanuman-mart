import type { Faq } from "@/types/catalog";
import type { LocalityTopic } from "@/types/location";

/**
 * Batch 1 — core area (Lower Parel to Khar Road) × the five services or
 * materials that matter most in each neighbourhood.
 *
 * Rules for this file (checked by tests/unit/pseo.test.ts):
 * - each neighbourhood gets its own mix of topics, chosen from what is
 *   actually sold or cleared there;
 * - every paragraph and FAQ is written for that page only — no shared
 *   sentences between pages;
 * - no invented jobs, clients, prices or reviews.
 */

type Copy = {
  h1: string;
  seoTitle: string;
  seoDescription: string;
  intro: string[];
  local: string[];
  faqs: Faq[];
};

const topic = (localitySlug: string, topicSlug: string, copy: Copy): LocalityTopic => ({
  citySlug: "mumbai",
  localitySlug,
  topicSlug,
  published: true,
  ...copy,
});

export const mumbaiCoreTopics: LocalityTopic[] = [
  /* ------------------------------------------------------------------ */
  /* Lower Parel — offices, mill compounds, restaurants                   */
  /* ------------------------------------------------------------------ */
  topic("lower-parel", "office-scrap-clearance", {
    h1: "Office scrap clearance in Lower Parel",
    seoTitle: "Office Scrap Clearance in Lower Parel, Mumbai",
    seoDescription:
      "Office clearance in Lower Parel's towers and mill compounds — workstations, chairs, steel storage, partitions, ACs. Planned around goods-lift slots.",
    intro: [
      "Offices in Lower Parel's mill compounds and towers are refitted, downsized and moved all the time. We clear the old workstations, chairs, steel storage, partitions and electricals, buy what is recyclable and plan removal around your building's goods-lift and loading rules.",
      "A clearance can be a whole floor before handover to the landlord or a few rooms during a refit. Send a rough inventory by area — or photos of each section — and we quote for the material we buy and the removal work together.",
    ],
    local: [
      "Most office buildings around Senapati Bapat Marg, Ganpatrao Kadam Marg and the Kamala Mills and Phoenix Mills compounds run their own loading rules: fixed goods-lift slots, a loading bay shared with other tenants, and contractor passes issued by the facility desk. Tell us those rules first. Removal is then scheduled inside them, including late evenings or weekends when the building allows only after-hours movement.",
      "Mill-compound offices are often low-rise with long internal walkways, while the towers have high floors and one goods lift. Both change the labour and time needed, so mention the floor, the distance from the lift to the loading point, and whether partitions and false-ceiling grids still have to be dismantled or are already down.",
    ],
    faqs: [
      {
        question: "Can you clear our office floor before the lease handover date?",
        answer:
          "Yes. Share the handover date and the building's permitted removal slots. The clearance is planned backwards from that date so the floor is empty in time for the landlord's inspection.",
      },
      {
        question: "Do you also take the glass-and-aluminium partitions?",
        answer:
          "Aluminium frames have scrap value. Tell us whether the partitions are still standing or already dismantled, and whether glass panels are included, so the quotation covers exactly what needs to go.",
      },
      {
        question: "What happens to the old computers and paper files?",
        answer:
          "Computers are e-waste and are listed separately. Paper files are bought as raddi; if they are confidential, arrange shredding before they leave your premises.",
      },
    ],
  }),
  topic("lower-parel", "computer-laptop-scrap", {
    h1: "Old computer and laptop scrap in Lower Parel",
    seoTitle: "Old Computer & Laptop Scrap Buyer in Lower Parel",
    seoDescription:
      "Sell old desktops, laptops, monitors, printers and servers from Lower Parel offices. Wipe the drives, send a list on WhatsApp, collection fits your gate-pass rules.",
    intro: [
      "Lower Parel's offices replace laptops, desktops, monitors and network equipment in batches during IT refreshes and office moves. We buy old computers and IT equipment from offices here, working or not, once the storage drives have been wiped or removed.",
      "Send a list with approximate counts — CPUs, laptops, monitors, printers, servers, switches — or photos of the store room. Newer machines that still work can be worth more than their scrap value, so mention the age and condition where you know it.",
    ],
    local: [
      "IT clearances here usually happen around an office refit, so the equipment sits in a store room or server room waiting for the facility team's slot. If your building on Senapati Bapat Marg, N. M. Joshi Marg or inside a mill compound needs an outward gate pass listing every item, share the format and the collection is matched to it.",
      "Data security stays with your company. Wipe drives with proper software, or pull them out and keep them before handover. Because IT equipment is e-waste under India's E-Waste Rules, we confirm clearly what we can take before the collection date rather than on the day.",
    ],
    faqs: [
      {
        question: "We have about forty old monitors and CPUs in a store room. Is that worth a pickup?",
        answer:
          "Yes, a lot that size is worth collecting. Send a photo of the store room and rough counts, and the quotation covers the equipment and its removal together.",
      },
      {
        question: "Should we hand over chargers, keyboards and cables as well?",
        answer:
          "Yes. Accessories are recycled in bulk and add to the lot, even though each piece on its own is worth little.",
      },
      {
        question: "Our building lets IT equipment leave only after office hours. Is that possible?",
        answer: "Yes. Once the slot is agreed in advance, the pickup is scheduled for the evening or weekend the building allows.",
      },
    ],
  }),
  topic("lower-parel", "ac-appliance-scrap", {
    h1: "Old AC scrap buyer in Lower Parel",
    seoTitle: "Old AC Scrap Buyer in Lower Parel, Mumbai",
    seoDescription:
      "Old split, cassette and window ACs bought in Lower Parel — offices, restaurants and homes, working or not. Send a photo of the outdoor unit for a price.",
    intro: [
      "When an office floor or restaurant in Lower Parel is refitted, the old split units, ceiling cassettes and window ACs usually go with it. We buy old ACs here, working or not, valued on their copper or aluminium coils, compressor and metal body.",
      "Send a photo of each outdoor unit and its label, the number of indoor units and whether they are still mounted. One home AC and twenty units from an office floor are quoted the same way: by what each unit contains.",
    ],
    local: [
      "In office towers the outdoor units are often on a common terrace, a service ledge or a plant area, and moving them needs the building engineer's permission and a goods-lift slot. In mill-compound restaurants they may sit on rooftops reached by narrow stairs. Tell us where the outdoor units are and how they are reached, so enough people come.",
      "Homes in the residential lanes off N. M. Joshi Marg and Delisle Road usually replace one or two window or split ACs at a time. Those are collected together with other household scrap — an old fridge, a cooler, raddi — in the same visit.",
    ],
    faqs: [
      {
        question: "Our outdoor units are on the building terrace. Can you bring them down?",
        answer:
          "Yes, once the building allows it. Share the terrace access, the lift that reaches it and any permission the facility team or society needs, and removal is planned around that.",
      },
      {
        question: "Is a copper-coil AC worth more than an aluminium one?",
        answer:
          "Yes. Copper coils carry a higher scrap value, which is why the photo of the outdoor unit and its label matters — it shows which coil the unit has.",
      },
      {
        question: "Do you take the AC stands and copper piping too?",
        answer: "Yes. Metal stands, brackets and copper piping that has already been removed are bought along with the units.",
      },
    ],
  }),
  topic("lower-parel", "office-furniture", {
    h1: "Office furniture scrap in Lower Parel",
    seoTitle: "Office Furniture Scrap Buyer in Lower Parel",
    seoDescription:
      "Workstations, chairs, steel almirahs, lockers and conference tables bought and removed from Lower Parel offices and co-working floors. Quote on WhatsApp.",
    intro: [
      "Workstations, chairs, steel almirahs, filing cabinets, lockers and conference tables make up most of what leaves a Lower Parel office during a move or refit. We buy office furniture here — steel by weight, and reusable pieces as furniture where they are in good condition.",
      "Laminated and particle-board desks have little recyclable value but still have to leave. One quotation covers both: what we buy, and what we remove so the floor is handed back empty.",
    ],
    local: [
      "Co-working floors and company offices in the mill compounds often replace furniture in one go when a new tenant or layout comes in. Count the workstations by type, note any steel storage and chair bases, and tell us whether desks have to be unbolted or are freestanding.",
      "Large almirahs and conference tables may not fit the goods lift in one piece. Mention the lift size if you know it. Furniture that has to be taken apart on the floor is planned in advance so it does not hold up the building's loading slot.",
    ],
    faqs: [
      {
        question: "We have sixty chairs and thirty workstations. Can you take only the furniture?",
        answer: "Yes. Furniture can be cleared on its own, or together with ACs, electricals and paper if the whole floor is being emptied.",
      },
      {
        question: "Are steel almirahs worth more than laminated desks?",
        answer:
          "Usually. Steel storage is valued by weight, while laminated desks have little scrap value. Usable furniture in good condition can be worth more than either as scrap.",
      },
      {
        question: "Can the furniture be removed over a weekend?",
        answer: "If the building allows weekend movement and it is agreed beforehand, removal is scheduled then.",
      },
    ],
  }),
  topic("lower-parel", "cardboard-scrap", {
    h1: "Carton and cardboard scrap in Lower Parel",
    seoTitle: "Carton & Cardboard Scrap Buyer in Lower Parel",
    seoDescription:
      "Cartons bought from Lower Parel restaurants, stores and offices — one-time lots after a move or regular pickups timed around mill-compound service hours.",
    intro: [
      "Restaurants, retail stores and offices in Lower Parel receive goods in cartons every day. We buy corrugated cartons and packaging board here in bulk — one-time loads after a move, or regular pickups for businesses that generate cartons every week.",
      "Flattened, dry cartons are easier to store and are valued better. Tell us whether you produce cartons weekly or have a single large lot, and roughly how many bundles or bags there are.",
    ],
    local: [
      "Restaurants and stores in the mill compounds usually have little storage space and strict hours for service vehicles. A pickup at a fixed time — before the compound gets busy, or after closing — keeps cartons from piling up at the back of house.",
      "Offices moving onto a new floor end up with a one-time pile of packing cartons from new furniture and equipment. Once everything is unpacked, keep the cartons flat and dry; they can go in one trip with any old furniture from the previous office.",
    ],
    faqs: [
      {
        question: "We are a restaurant in a mill compound. Can you pick up cartons every week?",
        answer:
          "Yes. Share your approximate weekly quantity, the compound's service-vehicle timings and where the cartons are kept, and a regular pickup is agreed.",
      },
      {
        question: "Do wet or oily cartons have any value?",
        answer: "Very little. Moisture and food contamination reduce the value of cardboard, so keep cartons dry and away from kitchen waste.",
      },
      {
        question: "Is a single pile of moving cartons worth a trip?",
        answer:
          "It depends on the quantity. Send a photo and an estimate, and we will tell you honestly whether a one-time trip makes sense or a combined pickup suits better.",
      },
    ],
  }),

  /* ------------------------------------------------------------------ */
  /* Prabhadevi — residential + offices, redevelopment, temple area       */
  /* ------------------------------------------------------------------ */
  topic("prabhadevi", "property-clearance", {
    h1: "Flat and property clearance in Prabhadevi",
    seoTitle: "Flat & Property Clearance in Prabhadevi, Mumbai",
    seoDescription:
      "Complete flat clearance in Prabhadevi before sale, tenancy or redevelopment — furniture, appliances, raddi and metal. Planned around society rules.",
    intro: [
      "Flats in Prabhadevi are emptied for sales, new tenancies, family moves and building redevelopment. We clear the whole property — furniture, appliances, raddi, household metal and fittings — buy what is recyclable and hand the flat back empty.",
      "Send photos of every room, the floor and lift details, and the date by which the flat must be empty. The quotation covers what we buy and the removal work in one go, so you know where you stand before a date is fixed.",
    ],
    local: [
      "Many residential buildings off Appasaheb Marathe Marg, Kakasaheb Gadgil Marg and around the Siddhivinayak temple area are older and going through redevelopment. When a whole building is vacating, several flats can be cleared together, which cuts the number of visits and the time the common areas are occupied.",
      "Traffic around the temple is heavy on Tuesdays and festival days, so pickups on those days are planned outside peak hours or moved to another day. Share the society's rules on lift use, working hours and where a tempo may stand, and the visit is planned around them.",
    ],
    faqs: [
      {
        question: "The family has moved out and the flat is locked. Does someone need to be there?",
        answer:
          "Someone authorised should be present at the start to confirm what goes, and at the end to check the flat. In between, the clearance proceeds as agreed.",
      },
      {
        question: "Can you take the grills and the water tank too?",
        answer:
          "Metal fittings that belong to the flat can be bought. In a redevelopment building, check with the society and the developer before selling grills, gates or tanks.",
      },
      {
        question: "Our lift is small. Will that slow the clearance down?",
        answer:
          "It can. Mention the lift size and the floor, so large almirahs and sofas are planned for — some may need to be taken apart before they leave the flat.",
      },
    ],
  }),
  topic("prabhadevi", "ac-appliance-scrap", {
    h1: "Old AC, fridge and appliance buyer in Prabhadevi",
    seoTitle: "Old AC, Fridge & Appliance Buyer in Prabhadevi",
    seoDescription:
      "Sell an old AC, fridge or washing machine in Prabhadevi, working or not. Removal from window ledges planned with the society. Send a photo for a price.",
    intro: [
      "Selling an old AC, fridge or washing machine in Prabhadevi? We buy household appliances here, working or not, and take ACs in bulk from offices on the Senapati Bapat Marg side when units are replaced floor by floor.",
      "Send a photo of each appliance and its label. For ACs, the outdoor unit shows whether the coil is copper or aluminium, which decides most of the value. Appliances that still work and are not too old can fetch more than scrap, so tell us if a unit still runs.",
    ],
    local: [
      "In Prabhadevi's older buildings, outdoor AC units often sit on window ledges or grills facing the road, and getting them down safely is the main part of the job. Tell us the floor, whether the unit is still fixed, and whether the society needs prior notice for work on the outer wall.",
      "If you are replacing a fridge or washing machine, the old one is usually collected along with other household scrap — newspapers, the carton from the new appliance, old utensils. Combining items in one visit is simpler for you and makes a small lot worth the trip.",
    ],
    faqs: [
      {
        question: "The AC is fixed outside my window on an upper floor. Can you remove it?",
        answer:
          "Tell us the floor and how the unit is mounted. Removal from a ledge or grill is planned with enough people, and with the society's permission where it is needed.",
      },
      {
        question: "Do you buy a fridge that has stopped working?",
        answer: "Yes. A non-working fridge is valued on its compressor, coils and metal body. A working one may be worth more.",
      },
      {
        question: "Can the carton from my new appliance go in the same pickup?",
        answer: "Yes. Cartons and packing from the new appliance are bought along with the old one.",
      },
    ],
  }),
  topic("prabhadevi", "paper-scrap", {
    h1: "Raddi and paper scrap pickup in Prabhadevi",
    seoTitle: "Raddi Wala in Prabhadevi — Paper Scrap Pickup",
    seoDescription:
      "Raddiwala pickup in Prabhadevi — newspapers, magazines, books and old office files, weighed at your door. Homes, societies and offices.",
    intro: [
      "Newspapers, magazines, old books and office files pile up in Prabhadevi homes and offices faster than most people notice. We buy raddi and paper scrap here — from a household stack of newspapers to boxes of old records from an office towards Senapati Bapat Marg.",
      "Dry, reasonably clean paper has the best value. Tell us roughly how much there is — the number of bundles, bags or boxes — and whether files have plastic covers, binders or metal clips that need to come off.",
    ],
    local: [
      "For homes, raddi is usually picked up with whatever else is lying around, so that one visit is worth it: old cartons, bottles, a broken appliance, utensils. Housing societies near Kakasaheb Gadgil Marg can also put many flats together into one collection day.",
      "Offices clearing record rooms should decide first how confidential files will be handled. If documents need certified shredding, arrange it before they leave the premises; ordinary files and printouts are then bought as paper scrap.",
    ],
    faqs: [
      {
        question: "Is one month of newspapers worth calling for?",
        answer:
          "A small stack on its own may not justify a trip. Add any other scrap you have — cartons, bottles, metal — or wait until the pile grows, and send a photo to check.",
      },
      {
        question: "Do you buy old school books and notebooks?",
        answer: "Yes, as paper. Remove plastic covers where you can.",
      },
      {
        question: "Is the raddi weighed at our door?",
        answer: "Yes. Paper is weighed in front of you at the time of pickup.",
      },
    ],
  }),
  topic("prabhadevi", "office-scrap-clearance", {
    h1: "Office clearance in Prabhadevi",
    seoTitle: "Office Clearance in Prabhadevi, Mumbai",
    seoDescription:
      "Office clearance in Prabhadevi's commercial and mixed-use buildings — furniture, electricals, files and fittings, removed within society hours.",
    intro: [
      "Offices in Prabhadevi's commercial buildings and the towers towards Senapati Bapat Marg move, downsize and refit like anywhere in central Mumbai. We clear old furniture, electricals, files and fittings from offices here and buy what is recyclable.",
      "Smaller offices are common in Prabhadevi — a few rooms rather than whole floors — so a clearance is often done in a single visit. Send photos of each room and a rough list of what has to go.",
    ],
    local: [
      "Many offices here are in mixed-use buildings where residents and businesses share the lift and the entrance, and societies in such buildings commonly allow office removals only at set hours. Share those rules and the clearance is planned so residents are not disturbed.",
      "Offices on the Parel side of the station, near the hospitals, sometimes hold equipment that is clinical or contaminated. We do not handle biomedical waste. For those premises, list only the non-clinical items — furniture, steel racks, ordinary electricals — when you enquire.",
    ],
    faqs: [
      {
        question: "We are a small office of five rooms. Is that worth a clearance?",
        answer: "Yes. Send photos of each room. A small office with furniture, steel storage and electricals is usually cleared in one visit.",
      },
      {
        question: "Can the office be cleared on a Sunday?",
        answer: "If the building allows it and it is agreed in advance, a Sunday clearance can be scheduled.",
      },
      {
        question: "Do you take old office ACs and UPS units?",
        answer: "Yes. ACs, UPS units and electrical fittings are bought along with the furniture. List UPS batteries separately.",
      },
    ],
  }),
  topic("prabhadevi", "wooden-furniture", {
    h1: "Old furniture buyer in Prabhadevi",
    seoTitle: "Old Furniture Buyer in Prabhadevi, Mumbai",
    seoDescription:
      "Old sofas, beds, almirahs and dining sets bought and removed in Prabhadevi. Heavy solid-wood pieces dismantled where needed. Photos on WhatsApp for a quote.",
    intro: [
      "Old sofas, beds, wooden almirahs, dining tables and showcases take up the most space when a Prabhadevi flat is cleared or redone. We buy and remove old wooden furniture here — usable pieces are valued higher, and broken or particle-board pieces are removed with the rest.",
      "Send a photo of each piece and mention the floor, lift size and staircase width. Furniture is collected on its own or in the same visit as appliances, raddi and household metal.",
    ],
    local: [
      "Older buildings in Prabhadevi often hold heavy solid-wood almirahs and beds made for rooms that were later renovated around them. Getting them out sometimes means taking them apart on the spot, which is planned before the visit so the lift and staircase are not blocked for long.",
      "When a building is going for redevelopment, several families usually clear furniture within the same few weeks. Coordinating pickups for neighbouring flats on one day saves each family from booking separate labour.",
    ],
    faqs: [
      {
        question: "Do you pay for old furniture or charge to take it away?",
        answer:
          "It depends on the material and condition. Solid wood and usable furniture have value; damaged particle-board furniture may only be removed. The quotation tells you which before anything is collected.",
      },
      {
        question: "Can you bring a sofa down from the fourth floor without a lift?",
        answer: "Yes, if the staircase allows it. Mention the floor and staircase width so the right number of people come.",
      },
      {
        question: "Will you take mattresses?",
        answer: "Mattresses are taken on discussion, usually together with other furniture from the same flat.",
      },
    ],
  }),

  /* ------------------------------------------------------------------ */
  /* Dadar — markets, shops, older societies                              */
  /* ------------------------------------------------------------------ */
  topic("dadar", "shop-clearance", {
    h1: "Shop clearance in Dadar",
    seoTitle: "Shop Clearance in Dadar — Racks, Counters, Stock",
    seoDescription:
      "Shop clearance in Dadar West and East — racks, counters, shutters, lofts and leftover stock around Ranade Road and Hindmata. Early-morning loading.",
    intro: [
      "Shops in Dadar close, change hands and renovate all the time, and the racks, counters, display units, signboards and leftover stock have to go before the handover date. We clear shops in Dadar West and East and buy the recyclable material.",
      "Send photos of the fixtures, the stock and the loft or godown if there is one, and tell us the date you need the shop empty. One quotation covers what we buy and the removal.",
    ],
    local: [
      "Around Ranade Road, Gokhale Road and the flower market, lanes are crowded from mid-morning and stopping a tempo is hard in peak hours. Clearances here usually start early in the morning or after shops close. Tell us the nearest point a vehicle can stop and any market rules on loading.",
      "In Dadar East, shops around Hindmata and Dr. Ambedkar Road often have lofts or godowns above or behind them filled with old stock and cartons. Include those in the photos — they usually hold more scrap than the shop floor itself.",
    ],
    faqs: [
      {
        question: "Our shutter is being replaced too. Do you buy the old one?",
        answer: "Yes. Rolling shutters, grills and metal frames are bought by weight. Tell us whether they are already removed or still fixed.",
      },
      {
        question: "Can the shop be cleared before 10 am?",
        answer: "Early-morning clearances are routine in Dadar's market lanes. Share the timing you need and the work is planned around it.",
      },
      {
        question: "Will you take leftover stock as well as the fixtures?",
        answer:
          "It depends on the material. Metal, plastic and packaging are bought; for other goods, send photos and we will tell you clearly before the visit what we can take.",
      },
    ],
  }),
  topic("dadar", "cardboard-scrap", {
    h1: "Carton (gatta) scrap buyer in Dadar",
    seoTitle: "Carton (Gatta) Scrap Buyer in Dadar, Mumbai",
    seoDescription:
      "Gatta and khokha bought in bulk from Dadar shops and wholesalers — weekly pickups or one-time loft clearances, timed for quiet market hours.",
    intro: [
      "Dadar's shops and wholesalers unpack goods all day, and the cartons — gatta or khokha — pile up in lofts, lanes and back rooms. We buy corrugated cartons and packaging board from Dadar businesses in bulk, as a one-time lot or on a regular schedule.",
      "Flatten the cartons, keep them dry, and tell us roughly how many you have each week. Regular collection keeps the shop floor and the lane outside clear.",
    ],
    local: [
      "Cloth and garment shops around Hindmata and retailers on Ranade Road receive stock in large cartons. Shopkeepers who store them in a loft can sell them every week or two instead of letting them take over the space.",
      "Pickups in the market area are timed for early morning or late evening, when loading is possible without blocking the lane. If several neighbouring shops sell cartons, a combined pickup on the same day is easier for everyone.",
      "Shops that sell cartons regularly get a quicker visit when the cartons are already flattened and tied in bundles near the shutter. Loose boxes take longer to load, which matters in a lane where a vehicle can stop only for a few minutes.",
    ],
    faqs: [
      {
        question: "We have cartons every day. How often can you collect?",
        answer: "It depends on your volume and storage space. Share the approximate weekly quantity and a schedule is agreed.",
      },
      {
        question: "Do printed cartons have value?",
        answer:
          "Printed corrugated cartons are bought like plain ones. Laminated or wax-coated board is worth less, so keep it separate if you can.",
      },
      {
        question: "Can you collect from a loft with a narrow ladder?",
        answer: "Yes. Mention the loft access so the cartons are bundled and brought down safely.",
      },
    ],
  }),
  topic("dadar", "home-scrap-pickup", {
    h1: "Home scrap pickup in Dadar",
    seoTitle: "Home Scrap Pickup in Dadar — Raddi & Bhangar",
    seoDescription:
      "Raddi and bhangar pickup from homes in Dadar — Shivaji Park, Hindu Colony, Parsi Colony, Naigaon. Weighed at your door, paid on the spot.",
    intro: [
      "Old newspapers, cartons, a broken cooler, utensils, bottles and pipes left over from repairs — most Dadar homes have a loft or storeroom full of them. We pick up raddi and bhangar from homes in Dadar West and East, weigh everything in front of you and pay on the spot.",
      "Tap what you have on the form or send photos on WhatsApp with your building name and area. You get a price on the same chat and a pickup time that suits you.",
    ],
    local: [
      "Residential lanes near Shivaji Park, the Portuguese Church area and Gokhale Road are quieter than the market streets, but parking is still tight. Tell us the building name and the nearest point a vehicle can stop; for a home pickup we usually come with a small vehicle and carry everything down.",
      "In Dadar East — Hindu Colony, Parsi Colony and Naigaon — many buildings are older, with steep staircases and no lift. Mention the floor so the right number of people come; you do not need to bring anything down yourself.",
    ],
    faqs: [
      {
        question: "Is there a minimum quantity for a home pickup in Dadar?",
        answer:
          "Send a photo of what you have. A few kilos of raddi alone may not justify a trip, but combined with cartons, metal or an old appliance it usually does.",
      },
      {
        question: "Do I need to sort the scrap before you come?",
        answer: "It helps but is not essential. Keeping paper, metal and plastic apart makes weighing quicker; the rest is sorted at your door.",
      },
      {
        question: "Can you come on a Sunday?",
        answer: "Tell us the day that suits you. Weekend pickups are possible when booked in advance.",
      },
    ],
  }),
  topic("dadar", "society-scrap-drive", {
    h1: "Housing society scrap drive in Dadar",
    seoTitle: "Housing Society Scrap Drive in Dadar",
    seoDescription:
      "One scrap collection day for your Dadar housing society — raddi, metal and old appliances weighed flat by flat at the compound. Committees, enquire on WhatsApp.",
    intro: [
      "Dadar's housing societies — around Shivaji Park, in Hindu Colony, Parsi Colony and Naigaon — have dozens of flats with raddi, old metal and appliances waiting to go. A society scrap drive brings it together on one announced day, weighed flat by flat.",
      "The committee fixes the date and a collection point, such as the compound or parking area. Residents bring their scrap down, it is weighed resident by resident, and each is settled for their own material on terms agreed beforehand.",
    ],
    local: [
      "Older Dadar societies often have small compounds and a single gate. Pick a collection point where scrap can be weighed without blocking residents' cars, and a time — usually a weekend morning — when most residents are at home.",
      "Societies preparing for redevelopment can use a drive to empty lofts and storerooms before shifting. Appliances and e-waste are noted separately on the day, since some of those items fall under e-waste rules.",
      "Committees that hold a drive once can make it a regular date — every quarter, or before Ganeshotsav and Diwali. Residents then get used to keeping scrap aside for the day instead of calling separate buyers.",
    ],
    faqs: [
      {
        question: "How many flats does a society need for a drive?",
        answer:
          "There is no fixed number. Share the approximate number of flats and what residents usually have, and we will suggest whether one drive or a regular monthly date suits you better.",
      },
      {
        question: "Can the proceeds go to the society fund?",
        answer: "Yes, if the committee and residents agree. Whether settlement is per resident or for the society is fixed before the drive.",
      },
      {
        question: "Do you bring the weighing scale?",
        answer: "Yes. Scrap is weighed at the collection point in front of each resident.",
      },
    ],
  }),
  topic("dadar", "wooden-furniture", {
    h1: "Old furniture buyer in Dadar",
    seoTitle: "Old Furniture Buyer in Dadar, Mumbai",
    seoDescription:
      "Old almirahs, beds, sofas, showcases and shop counters bought and removed in Dadar East and West. Usable pieces valued higher. Send photos on WhatsApp.",
    intro: [
      "Old almirahs, beds, sofas, showcases and dining sets are the hardest things to clear from a Dadar flat or shop. We buy and remove old wooden furniture across Dadar — usable pieces are valued higher, and damaged pieces are taken away with the rest.",
      "Send photos of each piece, the floor and lift details, and the date by which it must go. Furniture is picked up alone or with appliances, raddi and metal in one visit.",
    ],
    local: [
      "Shops in Dadar West's market lanes often replace wooden counters, cash desks and display shelves during renovations. These are cleared before or after market hours, when a vehicle can stop close to the shutter.",
      "Older buildings in Dadar East and around Shivaji Park have large solid-wood pieces — almirahs, cots, dressing tables — that may need to be taken apart to get through narrow doors and staircases. That is planned before the visit so it does not take all day.",
    ],
    faqs: [
      {
        question: "Is solid teak furniture worth more?",
        answer: "Usually, yes. Solid wood in good condition is valued above plywood or particle board. Send clear photos and we will tell you.",
      },
      {
        question: "Can you take a shop counter that is fixed to the wall?",
        answer: "Yes, if the landlord allows its removal. Tell us whether it is fixed or freestanding so the right tools are brought.",
      },
      {
        question: "We are shifting next week. Can you collect in time?",
        answer: "Send photos now with your moving date, and the pickup is planned before it.",
      },
    ],
  }),

  /* ------------------------------------------------------------------ */
  /* Matunga — older residential societies, colleges, King's Circle       */
  /* ------------------------------------------------------------------ */
  topic("matunga", "paper-scrap", {
    h1: "Raddi and old books buyer in Matunga",
    seoTitle: "Raddi & Old Books Buyer in Matunga, Mumbai",
    seoDescription:
      "Raddi, old books, notebooks and magazines bought from Matunga homes, schools and colleges — weighed at the door around King's Circle and Matunga West.",
    intro: [
      "Matunga homes are known for full bookshelves, stacks of newspapers and years of notebooks. We buy raddi, books, magazines and paper scrap from homes, schools and offices in Matunga — weighed at your door and paid on the spot.",
      "Tell us roughly how many bundles or boxes there are and whether it is mostly newspaper, books or office paper. Dry paper without plastic covers has the best value.",
    ],
    local: [
      "The residential lanes of Matunga West, and the King's Circle and Telang Road side of Matunga East, are full of older buildings with lofts and storerooms. A storeroom clearance often turns up far more paper than expected, so a photo of the loft helps us bring the right vehicle.",
      "Colleges and schools around Matunga clear old notebooks, files and library books at the end of the academic year. Institutions can share the volume and preferred dates; confidential exam papers should be handled under the institution's own disposal policy before they are sold.",
    ],
    faqs: [
      {
        question: "Do you buy old textbooks and novels?",
        answer: "Yes, as paper scrap. If some books are in good condition and you would rather donate them, set those aside before the pickup.",
      },
      {
        question: "Our loft has newspapers going back many years. Is that a problem?",
        answer: "No. Old newspapers are bought as long as they are reasonably dry. Paper that has been damp or mouldy is worth less.",
      },
      {
        question: "Can a college schedule a pickup during vacations?",
        answer: "Yes. Share the volume and the campus rules for vehicles, and a date is fixed when the campus allows entry.",
      },
    ],
  }),
  topic("matunga", "home-scrap-pickup", {
    h1: "Home scrap pickup in Matunga",
    seoTitle: "Home Scrap Pickup in Matunga — Raddiwala at Your Door",
    seoDescription:
      "Doorstep raddi and bhangar pickup in Matunga West, Matunga East and Labour Camp. We carry it down from buildings without lifts and pay on the spot.",
    intro: [
      "From raddi and old utensils to a broken washing machine, we pick up household scrap from homes in Matunga West, Matunga East and Matunga Labour Camp. Everything is weighed in front of you and paid before we leave.",
      "Tap what you have on the form or send photos on WhatsApp. You get a price on the same chat and a time that suits you — you do not need to carry anything downstairs.",
    ],
    local: [
      "Many Matunga buildings are low-rise with no lift or a small one, and many elderly residents live on their own in large flats. For them a doorstep pickup matters most. Mention the floor and the staircase, and enough people come to carry everything down.",
      "Around King's Circle and Telang Road, mornings before the market gets busy are the easiest time to stop a vehicle. In Matunga West's residential lanes parking is easier, but the building name and a nearby landmark help us reach you without calls back and forth.",
    ],
    faqs: [
      {
        question: "My parents live alone in Matunga. Can I arrange the pickup from outside Mumbai?",
        answer:
          "Yes. Book on WhatsApp with their address and phone number. They only need to show the items; payment can be made to them or to you by UPI.",
      },
      {
        question: "Do you buy old brass and copper utensils?",
        answer: "Yes, by weight. Brass and copper are valued higher than steel or aluminium.",
      },
      {
        question: "Can you take just one old fridge?",
        answer: "Yes. An old fridge on its own is usually worth a pickup. Send a photo and the floor details.",
      },
    ],
  }),
  topic("matunga", "property-clearance", {
    h1: "Flat and building clearance in Matunga",
    seoTitle: "Flat & Building Clearance in Matunga, Mumbai",
    seoDescription:
      "Clearing Matunga flats and buildings before redevelopment or a sale — furniture, appliances, metal, raddi. Flat-by-flat schedules as families move out.",
    intro: [
      "Matunga has many older buildings going for redevelopment and flats being emptied after a sale or a family move. We clear complete flats and buildings here — furniture, appliances, raddi and metal fittings — buy what is recyclable and leave the property empty.",
      "Share photos of every room, the floor and lift details, and the date the property must be vacated. For a whole building, list the number of flats and when each family is moving out.",
    ],
    local: [
      "Redevelopment usually means a fixed handover date to the developer and families leaving over a few weeks. Clearing flats as each family moves out — rather than all on the last day — avoids a rush and keeps the staircase free for residents still living there.",
      "Older Matunga flats hold solid furniture, steel cupboards, brass and copper household items and years of paper. In many redevelopment buildings, grills, water tanks and gates belong to the society, so confirm with the society before including them.",
    ],
    faqs: [
      {
        question: "We have to vacate in three weeks. Is that enough time?",
        answer: "Usually, yes. Send photos now so the clearance is planned well before your date.",
      },
      {
        question: "Can different flats in our building be cleared on different days?",
        answer: "Yes. Clearances are scheduled flat by flat as families move out, whether agreed with the society or with each owner.",
      },
      {
        question: "Who decides what is sold and what is thrown away?",
        answer: "You do. At the start, someone authorised walks through with us and marks what stays, what is sold and what is only to be removed.",
      },
    ],
  }),
  topic("matunga", "society-scrap-drive", {
    h1: "Housing society scrap drive in Matunga",
    seoTitle: "Housing Society Scrap Drive in Matunga",
    seoDescription:
      "A scrap drive for your Matunga society — raddi, metal, appliances and furniture from every flat in one morning, with door collection for senior residents.",
    intro: [
      "A scrap drive lets a Matunga housing society clear raddi, old metal, appliances and furniture from every flat in one morning. Residents bring their scrap to one point and are settled flat by flat for what they sell.",
      "The committee chooses the date and collection point and informs residents. We bring the weighing scale and people to load, and the collection point is cleared at the end.",
    ],
    local: [
      "Matunga societies are often several small buildings sharing one compound, with many senior residents. For those who cannot bring heavy items down, the committee can list their flats in advance and they are collected from the door during the drive.",
      "A drive works well a few weeks before Ganeshotsav or Diwali, when most families clean their lofts anyway. Fixing the date early gives residents time to sort paper, metal and appliances.",
      "On the day, residents are settled one by one at the collection point, so it helps if the committee shares a simple list of flat numbers in advance. Anything left unsold at the end, such as broken furniture, can be removed if that was agreed beforehand.",
    ],
    faqs: [
      {
        question: "Can you collect from elderly residents' flats during the drive?",
        answer: "Yes. Give us the list of flats in advance and they are collected from the door while the drive is on.",
      },
      {
        question: "Is a drive possible for a building with only twenty flats?",
        answer: "Yes. A smaller building can also join a neighbouring society on the same date to make the day easier to run.",
      },
      {
        question: "What should residents keep separate?",
        answer: "Paper, metal, plastic and appliances in separate bags or piles. Batteries and e-waste are handed over separately at the collection point.",
      },
    ],
  }),
  topic("matunga", "old-utensils", {
    h1: "Old utensils (bartan) buyer in Matunga",
    seoTitle: "Old Utensils (Bartan) Buyer in Matunga",
    seoDescription:
      "Old brass, copper, steel and aluminium utensils bought by weight from Matunga homes — pooja items, large vessels, plates and tins. Weighed in front of you.",
    intro: [
      "Old brass, copper, steel and aluminium utensils collect in Matunga kitchens and lofts over generations — pooja items, large cooking vessels, plates and storage tins. We buy old utensils by weight, metal by metal, from homes across Matunga.",
      "Keep each metal together if you can — brass, copper, steel and aluminium — and send a photo. Mixed lots are fine too; they are sorted and weighed in front of you.",
    ],
    local: [
      "When an older Matunga family flat is cleared for redevelopment or a move, the utensils are often the most valuable part of the household scrap. Large brass and copper vessels used for festivals and family functions are worth well above steel.",
      "If some pieces have sentimental or antique value, keep them aside before the visit — utensils are bought as metal by weight, not as antiques. Everything else is collected with the raddi and furniture in the same pickup.",
      "Old utensils are often stored in lofts in steel trunks along with lamps, pooja items and bells. Bring the whole trunk down or send a photo of the loft, and everything is sorted by metal and weighed at your door in one go.",
    ],
    faqs: [
      {
        question: "Do you pay more for brass than for steel?",
        answer: "Yes. Brass and copper are valued higher per kilo than stainless steel or aluminium.",
      },
      {
        question: "Can you tell whether a vessel is brass or copper?",
        answer: "Yes. Each piece is checked at the time of weighing and you are told which metal it is.",
      },
      {
        question: "Do you buy pressure cookers and old pans?",
        answer: "Yes, as aluminium or steel. Rubber gaskets and plastic handles are set aside during weighing.",
      },
    ],
  }),

  /* ------------------------------------------------------------------ */
  /* Mahim — our shop; workshops, Dharavi units, market                   */
  /* ------------------------------------------------------------------ */
  topic("mahim", "iron-scrap", {
    h1: "Iron (loha) scrap buyer in Mahim",
    seoTitle: "Iron (Loha) Scrap Buyer in Mahim — Since 1998",
    seoDescription:
      "Iron and loha scrap bought at our Mogal Lane shop in Mahim since 1998, or collected from workshops and Dharavi units. Grills, pipes, racks, heavy offcuts.",
    intro: [
      "Our shop has bought iron scrap in Mahim since 1998. Grills, gates, shutters, pipes, machine parts, racks and heavy offcuts from workshops — loha and lokhand of every grade — can be brought to the shop on Mogal Lane or collected from your premises.",
      "Iron is sold by weight, so grade and quantity decide the rate. Heavy, clean cast iron is valued differently from light, rusted or mixed iron. Tell us roughly what the lot is and how much there is.",
    ],
    local: [
      "Small workshops and fabrication units in Mahim and in Dharavi's industrial compounds produce offcuts, worn parts and old racking regularly. For units that generate iron scrap every week, a fixed pickup day keeps the floor clear and saves calling each time.",
      "Being close by, pickups in Mahim West — around Lady Jamshedji Road, Mori Road and the market — and on the Dharavi side across the Mahim–Sion Link Road can usually be arranged at short notice. Smaller loads can simply be brought to the shop.",
    ],
    faqs: [
      {
        question: "Can I bring iron scrap to your shop myself?",
        answer:
          "Yes. The shop is on Mogal Lane, Mahim (West), opposite United Industrial Estate — open Monday to Saturday 9 am to 8 pm, and Sunday 9 am to 6 pm.",
      },
      {
        question: "Is rusted iron worth selling?",
        answer: "Yes, though light, heavily rusted iron is valued below heavy, clean iron. Send a photo and it is graded honestly.",
      },
      {
        question: "Do you take grills that are still fixed to the wall?",
        answer: "Yes, if you have permission to remove them. Tell us whether they are already taken out or still fixed, as that changes the work involved.",
      },
    ],
  }),
  topic("mahim", "copper-scrap", {
    h1: "Copper (tamba) scrap buyer in Mahim",
    seoTitle: "Copper (Tamba) Scrap Buyer in Mahim, Mumbai",
    seoDescription:
      "Copper wire, cable, AC tubing and motor windings bought in Mahim — walk in to our Mogal Lane shop or book a pickup. Sorted copper gets a better rate.",
    intro: [
      "Copper is the most valuable scrap most homes and workshops have. We buy copper wire, cable, AC tubing, motor windings and busbars in Mahim — at the shop on Mogal Lane or collected from your premises.",
      "Copper is graded before it is weighed: bright bare wire, insulated cable, burnt wire and copper mixed with brass or steel are all valued differently. A photo and an approximate weight for each type gets you an accurate quote.",
    ],
    local: [
      "Electricians, AC technicians and motor-rewinding workshops in Mahim and Dharavi collect copper in small amounts that add up. Keeping it sorted by type — bare wire, insulated cable, tubing, windings — rather than in one bag is the simplest way to a better rate.",
      "Rewiring in Mahim West's older buildings also produces copper cable. Contractors can bring it to the shop after the job, or have it collected from the site with other metal fittings.",
      "Copper is weighed in front of you on a digital scale at the shop or at your premises, grade by grade. If you are unsure whether a piece is copper or brass, bring it anyway — it is checked before it is weighed.",
    ],
    faqs: [
      {
        question: "Should I strip the insulation before selling copper cable?",
        answer:
          "You do not have to. Insulated cable is bought as it is, at a lower rate than bare copper. Never burn the insulation off — burnt wire is worth less and burning cable is harmful.",
      },
      {
        question: "Do you buy copper from old AC units?",
        answer: "Yes. Copper tubing and coils from ACs are bought on their own, or you can sell the whole AC unit.",
      },
      {
        question: "Is a small amount of copper worth bringing in?",
        answer: "Usually, yes, because of its value. Walk in to the shop during opening hours.",
      },
    ],
  }),
  topic("mahim", "old-machinery", {
    h1: "Old machinery buyer in Mahim and Dharavi",
    seoTitle: "Old Machinery Buyer in Mahim & Dharavi",
    seoDescription:
      "Old lathes, presses, moulding machines, compressors and industrial sewing machines bought from Mahim and Dharavi units — as equipment, parts or metal.",
    intro: [
      "Small manufacturing units in Mahim and Dharavi run lathes, presses, industrial sewing machines, moulding machines, compressors and pumps until they are replaced. We buy old and non-working machinery here — as working equipment, as parts or as metal, whichever is worth more.",
      "Share the make, model, approximate year, whether the machine runs and whether it is still bolted down, with photos that include the nameplate. That is enough for a first quotation.",
    ],
    local: [
      "Units in Dharavi's industrial compounds and Mahim's small estates are often on upper floors or reached through narrow lanes, so the size and weight of the machine decide how it is taken out. Tell us the floor, the width of the door and lane, and whether lifting equipment can reach the spot.",
      "When a unit closes or moves, machines are usually sold together with racks, raw-material offcuts and electrical panels. One quotation for the whole unit saves dealing with several buyers, and with our shop in Mahim, inspection visits nearby are easy to arrange.",
    ],
    faqs: [
      {
        question: "The machine is still bolted to the floor. Can you take it out?",
        answer: "Tell us how it is fixed and its approximate weight. Removal of installed machines, including any dismantling, is planned before the quotation.",
      },
      {
        question: "Is a working machine valued differently from scrap?",
        answer: "Yes. A working machine that is still in demand can be worth more than its metal weight. Mention whether it runs.",
      },
      {
        question: "Can you visit our unit before quoting?",
        answer: "For larger machines, yes. Units in Mahim and Dharavi are close to our shop and easy to visit.",
      },
    ],
  }),
  topic("mahim", "plastic-scrap", {
    h1: "Plastic scrap buyer in Mahim and Dharavi",
    seoTitle: "Plastic Scrap Buyer in Mahim & Dharavi",
    seoDescription:
      "Plastic crates, drums, sheets, moulding rejects and film bought in bulk from Mahim and Dharavi units, shops and homes. Sorted plastic gets a better rate.",
    intro: [
      "Plastic from small units, shops and homes in Mahim and Dharavi — crates, drums, containers, sheets, moulding rejects and packaging film — is bought in bulk. Sorted, clean plastic is valued better than mixed lots.",
      "Tell us the type of plastic, whether it is clean and sorted, and the approximate weight or number of bags. Photos help us grade it before the pickup.",
    ],
    local: [
      "Dharavi is one of Mumbai's best-known plastic recycling clusters, and many units near Mahim produce regular volumes of offcuts and rejects. A fixed pickup day suits units that generate plastic every week and have little room to store it.",
      "Shops in the Mahim market area and homes in Mahim West usually have smaller amounts — broken buckets, crates, containers. These are collected along with other scrap in the same visit, or can be brought to the shop on Mogal Lane.",
      "Plastic that has been sitting outdoors in the sun becomes brittle and loses value, and wet or dirty film is hard to recycle. Storing sorted plastic under cover, in bags marked by type, makes weighing quicker and keeps the rate steady.",
    ],
    faqs: [
      {
        question: "Do you buy mixed plastic?",
        answer: "Yes, but sorted plastic is valued higher. Keeping hard plastic, film and different colours apart improves the rate.",
      },
      {
        question: "Can you collect plastic from our unit every week?",
        answer: "Yes. Share your approximate weekly quantity and storage space, and a regular day is agreed.",
      },
      {
        question: "Do you take containers that held chemicals?",
        answer: "Containers that held hazardous chemicals are not taken. Mention what the containers held when you enquire.",
      },
    ],
  }),
  topic("mahim", "shop-clearance", {
    h1: "Shop clearance in Mahim",
    seoTitle: "Shop Clearance in Mahim, Mumbai",
    seoDescription:
      "Shop clearance in Mahim West and the Dharavi side — racks, counters, shutters, signboards and stock. Our shop is in Mahim, so site visits are easy.",
    intro: [
      "Closing, moving or renovating a shop in Mahim? We clear counters, racks, display units, signboards, shutters and leftover stock from shops in Mahim West and on the Dharavi side, and buy the recyclable material.",
      "Send photos of the shop, the loft and any godown, with the date by which it must be empty. Because our own shop is in Mahim, a site visit before quoting is easy to arrange for larger shops.",
    ],
    local: [
      "Shops along Lady Jamshedji Road, Mori Road and around the Mahim market face the same problem as most market streets in Mumbai: little parking and busy hours. Clearances are planned for early mornings or after closing, with a vehicle sized for the lane.",
      "Metal racks, rolling shutters and aluminium frames carry most of the value in a shop clearance. If the shop is being renovated rather than closed, tell us which fixtures are being replaced so only those are removed.",
      "Shopkeepers in Mahim who are closing for good often have a mix of scrap that our shop handles every day — iron racks, aluminium frames, copper wiring, cartons and plastic. Being local, we can take all of it in one go rather than leaving the odd items behind.",
    ],
    faqs: [
      {
        question: "Can you clear the shop the day after we close?",
        answer: "Yes, if photos are shared beforehand and the date is agreed.",
      },
      {
        question: "Do you buy old shop signboards?",
        answer: "Metal and aluminium boards are bought by weight. Flex and acrylic have little value but are removed with the rest.",
      },
      {
        question: "We have stock left in the godown. Will you take it?",
        answer: "It depends on the material. Metal, plastic and packaging are bought; send photos of the stock and we will tell you clearly what we can take.",
      },
    ],
  }),

  /* ------------------------------------------------------------------ */
  /* Bandra — BKC offices, bungalows, Linking/Hill Road retail            */
  /* ------------------------------------------------------------------ */
  topic("bandra", "office-scrap-clearance", {
    h1: "Office clearance in Bandra and BKC",
    seoTitle: "Office Clearance in BKC & Bandra, Mumbai",
    seoDescription:
      "Office clearance in Bandra Kurla Complex and Bandra West — workstations, storage, ACs, cabling. Gate passes and night slots arranged with your facility team.",
    intro: [
      "BKC's banks, corporate offices and institutions refit and vacate floors regularly, and the workstations, chairs, storage, partitions, ACs and cabling all have to go. We clear offices in Bandra Kurla Complex and Bandra West, buy the recyclable material and work to each building's rules.",
      "Send an inventory by floor or photos of each area, the handover date and the building's goods-movement process. One quotation covers the material we buy and the removal.",
    ],
    local: [
      "BKC buildings typically ask for advance gate passes, vehicle details and a fixed slot for goods movement — sometimes only at night or on weekends. Share the facility team's requirements early; the clearance date is fixed once access is confirmed.",
      "Offices in Bandra West, along Hill Road, Linking Road and Turner Road, are usually smaller and in mixed-use buildings. Removal there is planned around the society's working hours and how close a vehicle can get.",
      "When a whole BKC floor is being handed back, removal can be split over several nights to fit the building's slots — furniture first, then electricals and cabling, then any partitions left standing. The order is agreed with your facility team before the first night.",
    ],
    faqs: [
      {
        question: "Our BKC building allows goods movement only at night. Can you work then?",
        answer: "Yes. Once the slot is confirmed and agreed in advance, removal is scheduled at night.",
      },
      {
        question: "Can you give the facility team the details it asks for?",
        answer: "Share the list of what the building requires — vehicle numbers, staff names, an inventory — and we will tell you what we can provide before the slot is booked.",
      },
      {
        question: "Do you take server racks and network cabling?",
        answer: "Yes. Racks and cabling are bought. IT equipment is handled under e-waste rules, and drives must be wiped or removed first.",
      },
    ],
  }),
  topic("bandra", "property-clearance", {
    h1: "Home and bungalow clearance in Bandra",
    seoTitle: "Home & Bungalow Clearance in Bandra West",
    seoDescription:
      "Complete home and bungalow clearance in Bandra — Pali Hill, Bandstand, Chapel Road, Ranwar. Furniture, appliances, metal and raddi before sale or redevelopment.",
    intro: [
      "Bandra West's bungalows and older buildings — around Pali Hill, Bandstand, Chapel Road and Ranwar — are cleared for sales, redevelopment, renovations and family moves. We clear complete homes here: furniture, appliances, raddi, metal fittings and household items.",
      "Send photos of every room, any outhouse or garage, and the date by which the property must be empty. One quotation covers what we buy and the removal work.",
    ],
    local: [
      "Many Bandra bungalows and old cottages sit on narrow lanes where only a small tempo can reach the gate. Tell us the lane width and the nearest point a larger vehicle can stop; bigger clearances are done in more than one trip.",
      "Older homes here often hold heavy wooden furniture, iron grills and gates, and household items gathered over decades. If some pieces are antiques or have family value, set them aside before the visit — everything else is valued as furniture or scrap.",
      "Some Bandra homes are cleared by family members living abroad or in another city. In that case one person on site — a relative, caretaker or the society manager — can supervise the clearance, while you agree the quotation and receive payment remotely.",
    ],
    faqs: [
      {
        question: "The house goes to the developer next month. Can you clear it in time?",
        answer: "Yes. Send photos now with the handover date, and the clearance is planned to finish before it.",
      },
      {
        question: "Can you clear the garage and the outhouse too?",
        answer: "Yes. Include them in the photos so the quotation covers the whole property.",
      },
      {
        question: "Do you take the bungalow's gates and grills?",
        answer: "Yes, if they are part of what you are selling. Tell us whether they are already removed or still fixed.",
      },
    ],
  }),
  topic("bandra", "ac-appliance-scrap", {
    h1: "Old AC buyer in Bandra",
    seoTitle: "Old AC Buyer in Bandra — Split, Window, Freezers",
    seoDescription:
      "Old ACs, fridges and deep freezers bought in Bandra — homes in Bandra West, Linking Road restaurants and BKC offices. Working or not; send a photo.",
    intro: [
      "Homes in Bandra West replacing an old split or window AC, restaurants on Linking Road refitting their kitchens, and BKC offices changing floor units all produce old ACs and appliances. We buy them here, working or not.",
      "Send a photo of each unit and its label, and say whether it is still mounted. The outdoor unit tells us whether the coil is copper or aluminium, which decides most of the value.",
    ],
    local: [
      "In Bandra West's buildings, outdoor units are often on balconies, window grills or building ledges. Removal is planned with the society's permission and enough people, especially on upper floors.",
      "Restaurants and cafés replacing kitchen equipment can sell old ACs together with refrigerators, deep freezers, stainless steel counters and exhaust ducting. Commercial chillers and large freezers are quoted once we have seen photos.",
      "Families shifting out of Bandra West often sell every appliance at once — two or three ACs, a fridge, a washing machine, a microwave and a geyser. Listing them together in one message gets a single price for the lot and one pickup slot, instead of separate visits for each item.",
    ],
    faqs: [
      {
        question: "Do you buy deep freezers from restaurants?",
        answer: "Yes. Deep freezers and commercial refrigeration are quoted from photos, together with any other kitchen equipment.",
      },
      {
        question: "Will you collect a single AC from a flat in Bandra West?",
        answer: "Yes. One AC is usually worth a pickup. Send a photo of the outdoor unit and the floor details.",
      },
      {
        question: "Is a working AC worth more?",
        answer: "A working unit that is not too old can be worth more than its scrap value. Mention its age and whether it cools.",
      },
    ],
  }),
  topic("bandra", "shop-clearance", {
    h1: "Shop and restaurant clearance in Bandra",
    seoTitle: "Shop & Restaurant Clearance in Bandra",
    seoDescription:
      "Shop, café and restaurant clearance on Hill Road, Linking Road and Turner Road — counters, fixtures, kitchen steel, ACs. Early-morning removal.",
    intro: [
      "Shops, cafés and restaurants on Hill Road, Linking Road and Turner Road change hands often, and the counters, display fixtures, aluminium frames, kitchen equipment and signage have to be cleared before the next fit-out. We clear them and buy the recyclable material.",
      "Send photos of the shop floor, the kitchen if there is one, and any storage, with the handover date. One quotation covers what we buy and the removal.",
    ],
    local: [
      "Linking Road and Hill Road are busy from late morning until night, and many lanes off them are narrow. Clearances here usually happen early in the morning, with a vehicle that can stop near the shutter without blocking the road.",
      "Restaurant clearances hold more value than they look: stainless steel counters, sinks, hoods and racks, copper and aluminium inside refrigeration equipment, and metal furniture. Listing kitchen equipment separately in the enquiry gives a more accurate quote.",
      "Retail chains closing an outlet on Linking Road usually need a written list for head office. Ask for the quotation to show fixtures, stock and electricals separately, so it can be checked against the store's own inventory.",
    ],
    faqs: [
      {
        question: "We are closing a café in Bandra West. What can you take?",
        answer: "Stainless steel kitchen equipment, refrigerators, ACs, metal furniture, racks and electricals are bought. Send photos of the kitchen and seating area.",
      },
      {
        question: "The landlord wants the shop bare. Do you remove fixed counters?",
        answer: "Yes, if the landlord allows it. Tell us which fixtures are fixed so the removal is planned.",
      },
      {
        question: "Can you work before the shops open?",
        answer: "Yes. Early-morning clearances are the norm on Linking Road and Hill Road.",
      },
    ],
  }),
  topic("bandra", "wooden-furniture", {
    h1: "Old furniture buyer in Bandra",
    seoTitle: "Old Furniture Buyer in Bandra, Mumbai",
    seoDescription:
      "Old sofas, beds, almirahs and dining sets bought and removed across Bandra West and East. Large solid-wood pieces dismantled where needed.",
    intro: [
      "Old sofas, beds, almirahs, dining sets and showcases are the bulk of most Bandra home clearances. We buy and remove old wooden furniture across Bandra West and East — usable and solid-wood pieces are valued higher, and damaged pieces are removed with the rest.",
      "Send photos of each piece, the floor and lift details, and the date by which it must go. Furniture is collected on its own or with appliances and other household scrap.",
    ],
    local: [
      "Bandra's older bungalows and buildings often have large solid-wood furniture — four-poster beds, carved almirahs, heavy dining tables — that has to be taken apart to fit through doors and stairwells. That is planned before the visit.",
      "Families moving within Bandra, or into smaller flats, often clear furniture in the last few days before the move. Booking early with photos gives you a firm price and a pickup slot before the movers arrive.",
      "If you are moving out of a rented flat in Bandra, check the inventory list with your landlord first. Furniture that came with the flat stays; only your own pieces are valued and taken away.",
    ],
    faqs: [
      {
        question: "Do you buy antique furniture?",
        answer: "Furniture is bought as reusable furniture or as material, not as antiques. If you believe a piece is antique, have it valued separately first.",
      },
      {
        question: "Our society has strict working hours. Is that a problem?",
        answer: "No. Share the society's hours and lift rules, and the pickup is planned within them.",
      },
      {
        question: "Will you take a broken sofa?",
        answer: "Yes, usually in the same visit as other items, so you do not need separate labour.",
      },
    ],
  }),

  /* ------------------------------------------------------------------ */
  /* Khar — renovation, redevelopment, Linking Road shops                 */
  /* ------------------------------------------------------------------ */
  topic("khar", "demolition-scrap", {
    h1: "Renovation and demolition scrap in Khar",
    seoTitle: "Renovation & Demolition Scrap Buyer in Khar",
    seoDescription:
      "Grills, gates, shutters, water tanks, pipes and aluminium windows bought from renovations and redevelopment sites in Khar. Metal only, no debris.",
    intro: [
      "Renovation and redevelopment are constant in Khar. When old bungalows and buildings are stripped or demolished, the grills, gates, shutters, water tanks, pipes, railings and aluminium windows are recyclable scrap. We buy them from homes, contractors and sites across Khar.",
      "Tell us what is to be removed, whether it is still fixed or already taken out, and roughly how much there is. Photos of the site help us quote accurately.",
    ],
    local: [
      "On redevelopment sites in Khar West, metal usually comes out in stages — fittings and windows first, then grills, gates and tanks, then structural steel during demolition. Selling at each stage keeps the site clear and stops metal getting mixed with debris, which lowers its value.",
      "We buy the recyclable metal, wiring and fittings only. Concrete, brick and mixed debris are construction and demolition waste and go through the municipal corporation's channels, so keep them separate from the scrap.",
      "Contractors working on several Khar sites can have each site's metal weighed and noted separately, so the records stay clear for every site owner.",
    ],
    faqs: [
      {
        question: "Who can sell the grills and tank of a building going for redevelopment?",
        answer: "Check with the society and the developer first. Fixtures in common areas usually belong to the society, and the developer may already have terms for them.",
      },
      {
        question: "Can you collect from one site more than once?",
        answer: "Yes. Contractors can schedule a pickup at each stage of the work.",
      },
      {
        question: "Do you take old wooden doors and window frames?",
        answer: "Wooden doors and frames are taken on discussion, depending on their condition and quantity.",
      },
    ],
  }),
  topic("khar", "property-clearance", {
    h1: "Bungalow and flat clearance in Khar",
    seoTitle: "Bungalow & Flat Clearance in Khar, Mumbai",
    seoDescription:
      "Clearing Khar bungalows and flats before handover to a developer — furniture, appliances, metal and raddi, planned back from your vacate date.",
    intro: [
      "Before an old Khar bungalow or building is handed to a developer, everything inside has to go — furniture, appliances, household metal, raddi and fittings. We clear complete homes in Khar West and Khar East and buy what is recyclable.",
      "Share photos of each room, the handover date and the access to the property. The clearance is planned backwards from the date you have to vacate.",
    ],
    local: [
      "Khar West's residential roads are lined with older bungalows and low-rise buildings being redeveloped one by one. When several families in a building vacate together, clearing them on one coordinated schedule saves time on the staircase and in the compound.",
      "Around Khar Danda and Golibar, lanes are narrow and vehicles can rarely reach the door. Mention the nearest point a vehicle can stop, so enough people come to carry items to it.",
      "Furniture and appliances in good condition are worth more than their scrap value, so point them out during the walk-through. Items you want to give to staff, relatives or a charity should be set aside before the clearance starts, so nothing is loaded by mistake.",
    ],
    faqs: [
      {
        question: "Can the house be cleared in one day?",
        answer: "It depends on the size and access. A flat is often cleared in a day; a large bungalow may take longer. You are told the expected time before the date is fixed.",
      },
      {
        question: "Do you take things that have no resale value?",
        answer: "If it is agreed in the quotation, items with no value are removed along with the rest, so you are not left with a separate job.",
      },
      {
        question: "Can you start while the family is still packing?",
        answer: "Yes. Rooms that are already packed or emptied are cleared first, and the rest on a later date.",
      },
    ],
  }),
  topic("khar", "aluminium-scrap", {
    h1: "Aluminium window and section scrap in Khar",
    seoTitle: "Aluminium Window Scrap Buyer in Khar, Mumbai",
    seoDescription:
      "Old aluminium sliding windows, doors, partitions and shopfront frames bought by weight in Khar — from homes, shops and window contractors.",
    intro: [
      "Renovations in Khar replace old aluminium sliding windows, doors, partitions and shop frames with new ones. We buy the old aluminium sections, sheets and frames by weight from homes, shops and contractors across Khar.",
      "Aluminium is valued best when it is separated from glass, rubber beading and steel screws. Tell us whether the windows are already removed and whether the glass is still in the frames.",
    ],
    local: [
      "Window contractors working in Khar West's buildings usually take out old frames within a few days. Stacking the sections in one place, away from debris, makes them quick to weigh and collect, and keeps their value up.",
      "Shops along Linking Road and S. V. Road in Khar often renew aluminium shopfronts and display frames during renovations. These are collected together with racks and other metal from the same shop.",
      "Homeowners replacing just a few windows can sell the old frames along with other renovation leftovers — copper wiring, pipes, an old geyser. Send one photo of the stacked frames and the rest of the pile, and the whole lot is quoted together.",
    ],
    faqs: [
      {
        question: "Do you buy aluminium windows with the glass still in them?",
        answer: "Yes, but the value is lower. Removing the glass first gets a better rate.",
      },
      {
        question: "Are aluminium sections priced the same as aluminium utensils?",
        answer: "No. Sections, castings, sheet and utensils are graded separately, so keep them apart if you can.",
      },
      {
        question: "Can a window contractor sell scrap from several sites together?",
        answer: "Yes. Sections from different jobs can be sold as one lot, or a pickup can be scheduled from each site.",
      },
    ],
  }),
  topic("khar", "home-scrap-pickup", {
    h1: "Home scrap pickup in Khar",
    seoTitle: "Home Scrap Pickup in Khar — Raddi & Bhangar",
    seoDescription:
      "Raddi and bhangar pickup from homes in Khar West, Khar East and Golibar — including leftovers after a renovation. Free pickup on order, paid on the spot.",
    intro: [
      "Raddi, old cartons, broken appliances, utensils, bottles and leftover fittings from repairs — we pick up household scrap from homes in Khar West and Khar East, weigh it in front of you and pay on the spot.",
      "Tap what you have on the form or send photos on WhatsApp. You get a price on the same chat and a pickup time that suits you.",
    ],
    local: [
      "Homes in Khar that have just finished a renovation usually have a mix to clear: old fittings, pipes, wiring offcuts, an old geyser or AC, and the cartons from new furniture. One pickup can take all of it, instead of separate trips to different buyers.",
      "Building societies in Khar West often restrict deliveries and service visits to set hours. Share the society's timings and the building name, and the pickup is booked within them.",
      "For a single item — one old geyser, a cooler or a stack of newspapers — send a photo first. If it is too small for a trip on its own, we will say so and suggest adding it to your next pickup.",
    ],
    faqs: [
      {
        question: "We just renovated. Will you take the old pipes and wiring?",
        answer: "Yes. Metal pipes, copper wiring and fittings are bought by weight. Keep them separate from debris.",
      },
      {
        question: "Is there a charge for the pickup?",
        answer: "Pickup from home is free on order, and you are paid for the scrap on the spot.",
      },
      {
        question: "Do you pick up from Khar East as well?",
        answer: "Yes. Pickups cover both Khar West and Khar East, including Golibar.",
      },
    ],
  }),
  topic("khar", "shop-clearance", {
    h1: "Shop clearance in Khar",
    seoTitle: "Shop Clearance in Khar — Linking Road & S. V. Road",
    seoDescription:
      "Boutique, salon, café and shop clearance on Linking Road and S. V. Road, Khar — counters, racks, fixtures, ACs. Early-morning or after-hours removal.",
    intro: [
      "Boutiques, salons, cafés and shops along Linking Road and S. V. Road in Khar are refitted often. We clear the old counters, racks, display fixtures, lighting, ACs and leftover packaging, and buy the recyclable material.",
      "Send photos of the shop and any storage, and tell us the handover or renovation start date. One quotation covers what we buy and the removal.",
    ],
    local: [
      "Linking Road in Khar is crowded through the day, so clearances are usually done early in the morning or after closing. A small vehicle that can stop near the shutter, with enough people to load quickly, keeps the job short.",
      "Salons and boutiques often have mirrors, glass shelves and lighting fixtures alongside metal racks. The metal and aluminium are bought; mention glass and electrical items separately so they are planned for.",
      "If the shop is moving rather than closing, tell us which racks and fixtures are going to the new premises. Only the pieces you are leaving behind are removed and valued, and the rest stays untouched for your movers.",
    ],
    faqs: [
      {
        question: "Can the shop be cleared overnight before the new fit-out starts?",
        answer: "If the building and market rules allow it and it is agreed in advance, yes.",
      },
      {
        question: "Do you take salon chairs and trolleys?",
        answer: "Metal salon chairs, trolleys and stands are bought by weight; working equipment may be worth more. Send photos.",
      },
      {
        question: "Will you take the old AC from the shop too?",
        answer: "Yes, as part of the same clearance. Send a photo of the outdoor unit.",
      },
    ],
  }),
];
