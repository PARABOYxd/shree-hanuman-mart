import type { Faq } from "@/types/catalog";

/** General FAQs used on the homepage and the /faq page. */
export const generalFaqs: { group: string; items: Faq[] }[] = [
  {
    group: "Selling scrap",
    items: [
      {
        question: "What kinds of scrap does Shree Hanuman Mart buy?",
        answer:
          "Metal scrap (iron, steel, copper, aluminium, brass and stainless steel), raddi — newspapers, notebooks, paper and cardboard — plastic, glass bottles, old ACs, fridges and washing machines, batteries, computers, old furniture and wooden items, electrical scrap and old machinery. Old electronics fall under India's E-Waste Rules, so please tell us what you have before handing it over.",
      },
      {
        question: "Do you publish scrap rates?",
        answer:
          "We publish indicative Mumbai scrap rates when current market ranges are available. Your final quote depends on the material grade, condition, quantity and pickup location.",
        relatedLink: { href: "/scrap-rates", label: "View indicative Mumbai scrap rates" },
      },
      {
        question: "Is there a minimum quantity?",
        answer:
          "In our core area, Lower Parel to Khar Road around our Mahim shop, we pick up smaller lots too. Further away, across the rest of Mumbai, Thane, Navi Mumbai and Bhiwandi, we collect loads worth ₹5,000 or more, because below that the vehicle and labour cost more than the scrap is worth. Not sure what your lot is worth? Send photos and we will tell you honestly.",
      },
      {
        question: "Do I need to sort the scrap before selling?",
        answer:
          "Not necessarily. Mixed lots can be quoted. Keeping high-value metals like copper and brass separate from iron usually improves the overall value.",
      },
    ],
  },
  {
    // Questions taken from real Google autocomplete demand (Nov 2026). Answer first, no invented prices.
    group: "Selling scrap in Mumbai",
    items: [
      {
        question: "What is the scrap rate today in Mumbai?",
        answer:
          "Scrap rates in Mumbai change every day with metal and paper markets. Copper and brass fetch the highest rates, then aluminium and stainless steel, then iron and mild steel; raddi and cartons are priced by paper type. Your exact rate depends on grade, condition and quantity — send photos on WhatsApp for today's price for your lot.",
      },
      {
        question: "What is the raddi rate in Mumbai?",
        answer:
          "The raddi rate in Mumbai depends on the type of paper — newspaper, white office paper, books and cartons are all priced differently — and on whether it is dry and free of plastic. Larger quantities, such as an office record room or a whole society, are easier to price well. Send the type and approximate kilos for a quote.",
      },
      {
        question: "Is there a bhangarwala or kabadiwala near me in Mumbai who picks up from home?",
        answer:
          "Yes. Shree Hanuman Mart picks up raddi, bhangar, old furniture and appliances from homes and workplaces across Mumbai, and pickup is free on order. The shop has been on Mogal Lane, Mahim (West) since 1998. Tap what you want to sell on the website or WhatsApp a photo to book.",
      },
      {
        question: "Do you buy old wooden furniture?",
        answer:
          "Yes, old furniture and wooden items are bought along with other scrap. Steel almirahs, racks and chair bases are valued by weight; furniture in good condition can be worth more. Particle-board furniture has little scrap value but can be cleared in the same visit. Send photos for a quote.",
      },
      {
        question: "Do you buy old ACs, fridges and washing machines in Mumbai?",
        answer:
          "Yes. Old ACs, fridges, washing machines and coolers are bought, working or not. These appliances fall under India's E-Waste (Management) Rules, 2022, so tell us what you have and we will confirm how each item will be handled. Several appliances from one office or building can be collected together.",
      },
      {
        question: "Where can I dispose of e-waste in Mumbai?",
        answer:
          "E-waste such as computers, laptops, printers, UPS units and phones must ultimately go to a registered recycler under the E-Waste (Management) Rules, 2022. List your items when you enquire and we will tell you clearly what we can take and which channel the rest needs. Wipe or remove data drives first.",
      },
      {
        question: "Can I sell scrap online in Mumbai?",
        answer:
          "Yes. Fill the short form on this website — what you want to sell, your name and area — and WhatsApp opens with your details filled in. Send it with a few photos, get a price on the same chat, and book a free pickup. No app or account is needed.",
      },
    ],
  },
  {
    group: "Clearance and collection",
    items: [
      {
        question: "Can you clear an entire property or premises?",
        answer:
          "Yes, we take enquiries for complete clearances of rooms, flats, houses, offices, shops, godowns, warehouses and factories. Share the property type, location and photos and we will quote for the job.",
      },
      {
        question: "How is collection arranged?",
        answer:
          "Once you accept a quotation, we agree a date and plan the vehicle and loading around your site — access, floor level, lift use and any building or market rules.",
      },
      {
        question: "Which areas do you collect from?",
        answer:
          "All of Mumbai — South Mumbai, the Western Line up to Dahisar, the Central Line up to Mulund and the Harbour Line. Our core area is Lower Parel to Khar Road, and the shop is in Mahim (West). We also collect in Thane, Navi Mumbai and Bhiwandi. Anywhere else nearby? Send your PIN code and we will confirm.",
      },
    ],
  },
  {
    group: "Enquiries",
    items: [
      {
        question: "How do I get a quotation?",
        answer:
          "Fill in a quotation form on this site, or message us on WhatsApp. The form prepares a WhatsApp message with your details; you send it and can attach photos in the same chat.",
      },
      {
        question: "What information helps you quote quickly?",
        answer:
          "The material or items, an approximate quantity, the pickup location and PIN code, and clear photos. For machinery, the make, model and nameplate photo help.",
      },
      {
        question: "Is my information shared with anyone?",
        answer:
          "No. Your details are used only to respond to your enquiry. See our privacy policy for more information.",
      },
    ],
  },
];

const byQuestion = (q: string): Faq => {
  const f = generalFaqs.flatMap((g) => g.items).find((x) => x.question === q);
  if (!f) throw new Error(`FAQ not found: ${q}`);
  return f;
};

/** Homepage: the questions people search most (rates, pickup, online selling) first. */
export const homepageFaqs: Faq[] = [
  byQuestion("What is the scrap rate today in Mumbai?"),
  byQuestion("Is there a bhangarwala or kabadiwala near me in Mumbai who picks up from home?"),
  byQuestion("What kinds of scrap does Shree Hanuman Mart buy?"),
  byQuestion("Can I sell scrap online in Mumbai?"),
  byQuestion("Do you buy old ACs, fridges and washing machines in Mumbai?"),
  byQuestion("Can you clear an entire property or premises?"),
  byQuestion("Which areas do you collect from?"),
];
