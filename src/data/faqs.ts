import type { Faq } from "@/types/catalog";

/** General FAQs used on the homepage and the /faq page. */
export const generalFaqs: { group: string; items: Faq[] }[] = [
  {
    group: "Selling scrap",
    items: [
      {
        question: "What kinds of scrap does Shree Hanuman Mart buy?",
        answer:
          "Metal scrap (iron, steel, copper, aluminium, brass and stainless steel), raddi — newspapers, notebooks, paper and cardboard — plastic, glass bottles, old furniture and wooden items, electrical scrap and old machinery. Old electronics fall under India's E-Waste Rules, so please tell us what you have before handing it over.",
      },
      {
        question: "Do you publish scrap rates?",
        answer:
          "No. Scrap rates change with metal and paper markets, and the value of a lot depends on its grade, condition and quantity. We quote for your actual material after seeing the details or photos.",
      },
      {
        question: "Is there a minimum quantity?",
        answer:
          "We focus on bulk lots and clearances. If you are unsure whether your quantity is enough, send the details — we will tell you honestly.",
      },
      {
        question: "Do I need to sort the scrap before selling?",
        answer:
          "Not necessarily. Mixed lots can be quoted. Keeping high-value metals like copper and brass separate from iron usually improves the overall value.",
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
          "Share your pickup location and PIN code with your enquiry and we will confirm whether we can collect from your site.",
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

export const homepageFaqs: Faq[] = [
  generalFaqs[0].items[0],
  generalFaqs[0].items[1],
  generalFaqs[0].items[2],
  generalFaqs[1].items[0],
  generalFaqs[1].items[2],
  generalFaqs[2].items[0],
];
