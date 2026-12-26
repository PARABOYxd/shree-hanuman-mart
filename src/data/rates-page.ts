import { siteConfig } from "@/config/site";
import type { ContentSection, Faq } from "@/types/catalog";

/**
 * Explainer copy and FAQs for /scrap-rates. No amounts here: the only numbers
 * on that page come from src/data/rates.ts.
 */
export const ratesPageSections: ContentSection[] = [
  {
    heading: "How scrap rates in Mumbai are set",
    paragraphs: [
      "Scrap is a commodity, so the rate we can offer follows the rate at which the material is sold on. Copper, brass and aluminium move with metal markets that react to global prices, the rupee and demand from smelters. Iron and steel follow what rolling mills and furnaces are paying, which shifts with construction and manufacturing activity. Paper and cartons follow what paper mills pay for recycled fibre.",
      "Our team sets these ranges and updates them regularly, and the date at the top of this page shows when they were last updated. The table shows a realistic range rather than one number, because two lots of the same metal can be worth quite different amounts once grade, condition and quantity are taken into account.",
    ],
  },
  {
    heading: "What raises the price you get",
    list: [
      "Clean, sorted material: bare copper kept apart from insulated cable, brass apart from iron, cartons apart from plastic.",
      "Larger quantity: a full load is cheaper to collect and process per kilo, so bulk lots sit near the top of the range.",
      "Dry paper and cartons: moisture adds weight that the mill deducts, so dry stock is valued higher.",
      "Easy access: material at ground level or near the gate is quicker to load than material on upper floors with no lift.",
      "Known grade: original stock such as MS sheet offcuts, copper busbars or extruded aluminium sections is easier to value than mixed scrap.",
    ],
  },
  {
    heading: "What lowers it",
    list: [
      "Mixed material: copper with brass fittings, aluminium with iron screws, or wire with heavy insulation all need sorting.",
      "Attachments and contamination: rubber, plastic, concrete, oil, paint or rust reduce the recoverable metal.",
      "Wet, soiled or waxed cartons and paper with heavy plastic coating.",
      "Very small quantities or hard-to-reach locations, where collection costs take a bigger share of the value.",
      `Pickups outside our core area of Lower Parel to Khar Road, where we collect loads worth ${siteConfig.minLoadOutsideCore} or more.`,
    ],
  },
  {
    heading: "Rates for bulk lots, clearances and old windows",
    paragraphs: [
      "Businesses and housing societies rarely sell one material at a time. An office refit brings copper cabling, aluminium partitions, old AC units and cartons together; a godown clearance mixes racking, drums and packaging; a redevelopment building has grills, gates and old aluminium windows. For lots like these we price each material at its own rate and quote one figure for the whole job, so you do not have to sort or sell in pieces.",
      "If you are replacing old windows or removing grills, the aluminium and iron you take out has scrap value that can offset the cost of the new work. Share photos of the frames and the number of windows, and we will tell you what the old material is worth.",
    ],
    links: [
      { href: "/bulk-scrap", label: "Bulk scrap quotes" },
      { href: "/windows", label: "Old window removal & new windows" },
    ],
  },
  {
    heading: "How to get an exact quote on WhatsApp",
    paragraphs: [
      "The fastest way to a firm price is to send clear photos of the material on WhatsApp, with an approximate weight or count, your pickup location and anything about access such as floor, lift or loading timings. If the lot is mixed, a photo of each type helps us grade it properly.",
      "We reply with a quote for your actual lot. On pickup day the material is weighed on a digital scale in front of you and you are paid on the spot by cash or UPI. For large or mixed lots, such as a factory, godown or office clearance, we can inspect the site first and quote for the whole job.",
    ],
  },
];

export const ratesPageFaqs: Faq[] = [
  {
    question: "Are the rates on this page the final price?",
    answer:
      "No. They are indicative Mumbai ranges for planning. The final price depends on the grade, how clean and sorted the material is, the quantity and pickup access. Send photos on WhatsApp for an exact quote for your lot.",
  },
  {
    question: "How often are the scrap rates updated?",
    answer:
      "Our team updates the ranges regularly. The \"last updated\" date above the table shows when they were last changed. If the rates have not been reviewed recently, this page is taken down rather than showing outdated prices.",
  },
  {
    question: "Why is my quote lower than the top of the range?",
    answer:
      "The top of the range is for clean, sorted material in a good-sized lot that is easy to load. Mixed metals, attachments such as plastic or rubber, wet paper, small quantities or difficult access all bring the price down. We explain what affected the quote.",
  },
  {
    question: "How is the scrap weighed and paid for?",
    answer:
      "Material is weighed on a digital scale in front of you at pickup, and payment is made on the spot by cash or UPI.",
  },
  {
    question: "Do you collect scrap from my location?",
    answer: `We collect across Mumbai, Thane, Navi Mumbai and Bhiwandi with free pickup on order. Our core area is Lower Parel to Khar Road; outside it we collect loads worth ${siteConfig.minLoadOutsideCore} or more. Send your PIN code on WhatsApp to confirm.`,
  },
];
