import { siteConfig, whatsappBaseUrl } from "@/config/site";
import {
  JOB_TYPES,
  WHEN_CHOICES,
  SCRAP_CHOICES,
  WINDOW_NEEDS,
  WINDOW_SCOPES,
  labelFor,
  type BulkScrapLead,
  type GeneralEnquiryLead,
  type PropertyClearanceLead,
  type WindowEnquiryLead,
} from "@/schemas/lead.schema";

export type LeadKind = "bulk" | "property" | "general" | "windows";

export type Utm = Partial<Record<"utm_source" | "utm_medium" | "utm_campaign" | "utm_term" | "utm_content", string>>;

export type LeadMeta = {
  reference: string;
  /** Path of the page the form was submitted from. */
  sourcePage: string;
  /** Service or material the page is about, if any. */
  context?: string;
  utm?: Utm;
};

const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I

/** Human-friendly lead reference, e.g. "SHM-261130-7KQ4". */
export function generateReference(now: Date = new Date(), random: () => number = Math.random): string {
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  let suffix = "";
  for (let i = 0; i < 4; i++) suffix += REF_ALPHABET[Math.floor(random() * REF_ALPHABET.length)];
  return `SHM-${yy}${mm}${dd}-${suffix}`;
}

type Line = [label: string, value: string | undefined];

function compose(title: string, lines: Line[], meta: LeadMeta, closing: string): string {
  const body = lines
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([k, v]) => `*${k}:* ${v}`)
    .join("\n");

  const utm = meta.utm
    ? Object.entries(meta.utm)
        .filter(([, v]) => v)
        .map(([k, v]) => `${k.replace("utm_", "")}=${v}`)
        .join(", ")
    : "";

  const footer = [
    `Ref: ${meta.reference}`,
    `Page: ${meta.sourcePage}${meta.context ? ` (${meta.context})` : ""}`,
    utm ? `Campaign: ${utm}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return `Hello ${siteConfig.name}, ${title}\n\n${body}\n\n${closing}\n\n${footer}`;
}

const HIGH_VALUE_SCRAP = new Set(["copper", "machinery", "electronics", "battery"]);
const BULK_QUANTITY_RE = /\b(ton|tonne|tonnes|mt|tempo|truck|lorry|container|load|lots?|bulk)\b|\b([5-9]\d{2,}|\d{4,})\s*(kg|kgs)?\b/i;
const HIGH_VALUE_JOBS = new Set(["redevelopment", "office", "godown", "dismantling", "bulk-scrap"]);
const LARGE_JOB_SIZE_RE = /\b(sq\s?ft|sqft|flats?|floors?|building|warehouse|factory|hotel|ton|tonne|tonnes|tempo)\b/i;

/** Classify bulk enquiries so high-ticket B2B/heavy loads stand out immediately in WhatsApp. */
export function bulkLeadPriority(d: BulkScrapLead): "HIGH-VALUE BULK" | "STANDARD PICKUP" {
  const hasHighValueScrap = d.scrapTypes.some((t) => HIGH_VALUE_SCRAP.has(t));
  const hasHeavyQty = Boolean(d.quantity && BULK_QUANTITY_RE.test(d.quantity));
  if (hasHighValueScrap || hasHeavyQty || d.scrapTypes.length >= 3) return "HIGH-VALUE BULK";
  return "STANDARD PICKUP";
}

/** Classify clearance enquiries so commercial, society and dismantling jobs stand out in WhatsApp. */
export function clearanceLeadPriority(d: PropertyClearanceLead): "HIGH-VALUE CLEARANCE" | "STANDARD CLEARANCE" {
  if (HIGH_VALUE_JOBS.has(d.jobType) || Boolean(d.jobSize && LARGE_JOB_SIZE_RE.test(d.jobSize))) {
    return "HIGH-VALUE CLEARANCE";
  }
  return "STANDARD CLEARANCE";
}

export function bulkScrapMessage(d: BulkScrapLead, meta: LeadMeta): string {
  return compose(
    "I want to sell scrap.",
    [
      ["Priority", bulkLeadPriority(d)],
      ["Name", d.name],
      ["Mobile", d.phone],
      ["Scrap", d.scrapTypes.map((t) => labelFor(SCRAP_CHOICES, t)).join(", ")],
      ["Approx quantity", d.quantity],
      ["Area", d.area],
      ["Details", d.details],
    ],
    meta,
    "I will send photos in this chat.",
  );
}

export function propertyClearanceMessage(d: PropertyClearanceLead, meta: LeadMeta): string {
  return compose(
    `I need a quote for: ${labelFor(JOB_TYPES, d.jobType)}.`,
    [
      ["Priority", clearanceLeadPriority(d)],
      ["Name", d.name],
      ["Mobile", d.phone],
      ["Job type", labelFor(JOB_TYPES, d.jobType)],
      ["Job size", d.jobSize],
      ["When", d.when ? labelFor(WHEN_CHOICES, d.when) : undefined],
      ["Area", d.area],
      ["Details", d.details],
    ],
    meta,
    "I will send photos in this chat.",
  );
}

export function generalEnquiryMessage(d: GeneralEnquiryLead, meta: LeadMeta): string {
  return compose("I have a question.", [["Name", d.name], ["Mobile", d.phone], ["Message", d.message]], meta, "Please reply here.");
}

export function windowEnquiryMessage(d: WindowEnquiryLead, meta: LeadMeta): string {
  return compose(
    `I am enquiring about windows (${labelFor(WINDOW_NEEDS, d.windowNeed)}).`,
    [
      ["Name", d.name],
      ["Mobile", d.phone],
      ["Requirement", labelFor(WINDOW_NEEDS, d.windowNeed)],
      ["Service", d.windowScope ? labelFor(WINDOW_SCOPES, d.windowScope) : undefined],
      ["Size / count", d.jobSize],
      ["When", d.when ? labelFor(WHEN_CHOICES, d.when) : undefined],
      ["Area", d.area],
      ["Details", d.details],
    ],
    meta,
    "Please share options, availability and a quote.",
  );
}

/** Click-to-chat URL with a prefilled message (wa.me works on mobile and desktop). */
export function whatsappUrl(text?: string): string {
  const body = text || whatsappIntro();
  return `${whatsappBaseUrl}?text=${encodeURIComponent(body)}`;
}

/** A short, page-specific opener for plain WhatsApp buttons. */
export function whatsappIntro(topic?: string): string {
  return topic
    ? `Hi, I have scrap / a space to clear in ___ (${topic})`
    : `Hi, I have scrap / a space to clear in ___`;
}
