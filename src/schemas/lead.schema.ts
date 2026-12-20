/**
 * Lead form vocabularies and validation.
 *
 * Validation is a few lines of plain TypeScript rather than a schema library:
 * the forms are tiny, and this keeps ~18 KB (gzip) of JavaScript off every
 * page that has a form.
 */

/* -------------------------------------------------------------------------- */
/* Catalogue vocabularies (used by services/materials data, not shown in forms) */
/* -------------------------------------------------------------------------- */

export const BUSINESS_TYPES = [
  { value: "factory", label: "Factory / manufacturing unit" },
  { value: "warehouse", label: "Warehouse" },
  { value: "office", label: "Office" },
  { value: "shop", label: "Shop / showroom" },
  { value: "contractor", label: "Contractor" },
  { value: "residential", label: "Residential" },
  { value: "other", label: "Other" },
] as const;

export const SCRAP_CATEGORIES = [
  { value: "iron", label: "Iron" },
  { value: "steel", label: "Steel" },
  { value: "stainless-steel", label: "Stainless steel" },
  { value: "copper", label: "Copper" },
  { value: "aluminium", label: "Aluminium" },
  { value: "brass", label: "Brass" },
  { value: "paper", label: "Paper" },
  { value: "cardboard", label: "Cardboard" },
  { value: "plastic", label: "Plastic" },
  { value: "e-waste", label: "E-waste" },
  { value: "electrical", label: "Electrical scrap" },
  { value: "machinery", label: "Machinery" },
  { value: "furniture", label: "Office furniture" },
  { value: "battery", label: "Batteries" },
  { value: "glass", label: "Glass bottles" },
  { value: "mixed", label: "Mixed scrap" },
  { value: "other", label: "Other" },
] as const;

/* -------------------------------------------------------------------------- */
/* Form choices — few, plain words, tap-friendly                              */
/* -------------------------------------------------------------------------- */

/** What the visitor wants to sell. Several can be chosen. */
export const SCRAP_CHOICES = [
  { value: "raddi", label: "Raddi / Paper / Carton" },
  { value: "iron", label: "Iron / Steel" },
  { value: "copper", label: "Copper / Brass" },
  { value: "aluminium", label: "Aluminium" },
  { value: "plastic", label: "Plastic" },
  { value: "electronics", label: "AC / Fridge / Electronics" },
  { value: "battery", label: "Batteries" },
  { value: "furniture", label: "Old furniture / Wood" },
  { value: "bottles", label: "Glass bottles" },
  { value: "machinery", label: "Machines" },
  { value: "other", label: "Mixed / Other" },
] as const;

/** Kind of job on the clearance / dismantling form. One choice, required. */
export const JOB_TYPES = [
  { value: "window-removal", label: "Window removal" },
  { value: "flat", label: "Flat / house vacating" },
  { value: "office", label: "Office clearance" },
  { value: "godown", label: "Godown / warehouse clearance" },
  { value: "redevelopment", label: "Redevelopment (society)" },
  { value: "dismantling", label: "Dismantling" },
  { value: "bulk-scrap", label: "Bulk scrap (material only)" },
  { value: "other", label: "Other" },
] as const;

/** Job-size hint that matches the chosen job type. */
export const JOB_SIZE_HINTS: Record<string, string> = {
  "window-removal": "e.g. 12 windows",
  flat: "e.g. 2BHK",
  office: "e.g. 3,000 sq ft",
  godown: "e.g. 3,000 sq ft",
  redevelopment: "e.g. 40 flats",
  dismantling: "e.g. 2BHK or 3,000 sq ft",
  "bulk-scrap": "e.g. 2 tonnes, 1 tempo",
};
export const DEFAULT_JOB_SIZE_HINT = "e.g. 2BHK, 12 windows, 3,000 sq ft";

/** Window buyer/exchange options on /windows. */
export const WINDOW_NEEDS = [
  { value: "buy-new", label: "Buy new windows" },
  { value: "buy-used", label: "Buy second-hand windows" },
  { value: "exchange", label: "Exchange (Old out + New in)" },
  { value: "remove-only", label: "Sell old windows & grills" },
  { value: "invisible-grill", label: "Invisible grill for balcony / window" },
] as const;

export const WINDOW_SCOPES = [
  { value: "supply-and-fit", label: "With fitting" },
  { value: "supply-only", label: "Supply only (pickup / delivery)" },
] as const;

/** When the job should happen. Optional. */
export const WHEN_CHOICES = [
  { value: "asap", label: "As soon as possible" },
  { value: "week", label: "Within a week" },
  { value: "month", label: "Within a month" },
  { value: "date", label: "Fixed date (write it below)" },
] as const;

type Values<T extends readonly { value: string }[]> = T[number]["value"];

export type BusinessType = Values<typeof BUSINESS_TYPES>;
export type ScrapCategory = Values<typeof SCRAP_CATEGORIES>;
export type ScrapChoice = Values<typeof SCRAP_CHOICES>;
export type JobType = Values<typeof JOB_TYPES>;
export type WhenChoice = Values<typeof WHEN_CHOICES>;
export type WindowNeed = Values<typeof WINDOW_NEEDS>;
export type WindowScope = Values<typeof WINDOW_SCOPES>;

/** Pre-select the right chip on a material or service page. */
export function scrapChoiceFor(category?: ScrapCategory): ScrapChoice | undefined {
  if (!category) return undefined;
  const map: Record<ScrapCategory, ScrapChoice> = {
    iron: "iron",
    steel: "iron",
    "stainless-steel": "iron",
    copper: "copper",
    brass: "copper",
    aluminium: "aluminium",
    paper: "raddi",
    cardboard: "raddi",
    plastic: "plastic",
    "e-waste": "electronics",
    electrical: "electronics",
    machinery: "machinery",
    furniture: "furniture",
    battery: "battery",
    glass: "bottles",
    mixed: "other",
    other: "other",
  };
  return map[category];
}

export function labelFor<T extends readonly { value: string; label: string }[]>(
  list: T,
  value: string | undefined,
): string {
  return list.find((o) => o.value === value)?.label ?? value ?? "";
}

/* -------------------------------------------------------------------------- */
/* Validation                                                                 */
/* -------------------------------------------------------------------------- */

export type FieldErrors = Record<string, string>;
type Raw = Record<string, unknown>;

/** A form schema: the fields it reads and a function that checks them. */
export type Schema<T> = {
  fields: readonly (keyof T & string)[];
  check: (input: Raw, errors: FieldErrors) => T;
};

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const tooLong = (max: number) => `Please keep it under ${max} characters.`;

function required(
  input: Raw,
  key: string,
  errors: FieldErrors,
  { missing, min, max, tooShort = "Please write a little more." }: { missing: string; min: number; max: number; tooShort?: string },
): string {
  const v = text(input[key]);
  if (!v) errors[key] = missing;
  else if (v.length < min) errors[key] = tooShort;
  else if (v.length > max) errors[key] = tooLong(max);
  return v;
}

function optional(input: Raw, key: string, errors: FieldErrors, max: number): string | undefined {
  const v = text(input[key]);
  if (v.length > max) errors[key] = tooLong(max);
  return v || undefined;
}

function oneOf<T extends readonly { value: string }[]>(list: T, v: unknown): v is Values<T> {
  return typeof v === "string" && list.some((o) => o.value === v);
}

const nameRule = { missing: "Please write your name.", min: 2, max: 60, tooShort: "Please write your full name." };
/** Indian mobile number: 10 digits starting 6-9; a leading +91, 91 or 0 and spaces/dashes are fine. */
export function normalizeMobile(v: unknown): string {
  let d = text(v).replace(/[^\d]/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : "";
}

function mobile(input: Raw, errors: FieldErrors): string {
  const raw = text(input.phone);
  const v = normalizeMobile(raw);
  if (!raw) errors.phone = "Please write your mobile number.";
  else if (!v) errors.phone = "Please write a 10-digit mobile number.";
  return v;
}

const areaRule = { missing: "Please write your area (e.g. Dadar West).", min: 2, max: 120 };

/* -------------------------------------------------------------------------- */
/* Form schemas — only what is needed to reply on WhatsApp                     */
/* -------------------------------------------------------------------------- */

export type BulkScrapLead = {
  name?: string;
  phone: string;
  scrapTypes: ScrapChoice[];
  area?: string;
  quantity?: string;
  details?: string;
};

export type PropertyClearanceLead = {
  name?: string;
  phone: string;
  jobType: JobType;
  jobSize?: string;
  when?: WhenChoice;
  area?: string;
  details?: string;
};

export type GeneralEnquiryLead = { name: string; phone: string; message: string };

export type WindowEnquiryLead = {
  windowNeed: WindowNeed;
  windowScope?: WindowScope;
  phone: string;
  name?: string;
  area?: string;
  jobSize?: string;
  when?: WhenChoice;
  details?: string;
};

export const bulkScrapSchema: Schema<BulkScrapLead> = {
  fields: ["scrapTypes", "phone", "name", "area", "quantity", "details"],
  check(input, errors) {
    const name = optional(input, "name", errors, 60);
    const phone = mobile(input, errors);
    const raw = Array.isArray(input.scrapTypes) ? input.scrapTypes : [];
    const scrapTypes = raw.filter((v): v is ScrapChoice => oneOf(SCRAP_CHOICES, v));
    if (scrapTypes.length === 0 || scrapTypes.length !== raw.length) errors.scrapTypes = "Tap at least one thing you want to sell.";
    const area = optional(input, "area", errors, 120);
    const quantity = optional(input, "quantity", errors, 60);
    const details = optional(input, "details", errors, 500);
    return { name, phone, scrapTypes, area, quantity, details };
  },
};

export const propertyClearanceSchema: Schema<PropertyClearanceLead> = {
  fields: ["jobType", "phone", "name", "area", "jobSize", "when", "details"],
  check(input, errors) {
    const name = optional(input, "name", errors, 60);
    const phone = mobile(input, errors);
    const jobType = input.jobType;
    if (!oneOf(JOB_TYPES, jobType)) errors.jobType = "Tap the kind of job.";
    const area = optional(input, "area", errors, 120);
    const jobSize = optional(input, "jobSize", errors, 60);
    const rawWhen = input.when;
    const when = oneOf(WHEN_CHOICES, rawWhen) ? rawWhen : undefined;
    const details = optional(input, "details", errors, 500);
    return { name, phone, jobType: jobType as JobType, jobSize, when, area, details };
  },
};

export const generalEnquirySchema: Schema<GeneralEnquiryLead> = {
  fields: ["name", "phone", "message"],
  check(input, errors) {
    const name = required(input, "name", errors, nameRule);
    const phone = mobile(input, errors);
    const message = required(input, "message", errors, { missing: "Please write your message.", min: 5, max: 500 });
    return { name, phone, message };
  },
};

export const windowEnquirySchema: Schema<WindowEnquiryLead> = {
  fields: ["windowNeed", "windowScope", "phone", "name", "area", "jobSize", "when", "details"],
  check(input, errors) {
    const name = optional(input, "name", errors, 60);
    const phone = mobile(input, errors);
    const windowNeed = input.windowNeed;
    if (!oneOf(WINDOW_NEEDS, windowNeed)) errors.windowNeed = "Tap what you need.";
    const rawScope = input.windowScope;
    const windowScope = oneOf(WINDOW_SCOPES, rawScope) ? rawScope : undefined;
    const area = optional(input, "area", errors, 120);
    const jobSize = optional(input, "jobSize", errors, 80);
    const rawWhen = input.when;
    const when = oneOf(WHEN_CHOICES, rawWhen) ? rawWhen : undefined;
    const details = optional(input, "details", errors, 500);
    return { windowNeed: windowNeed as WindowNeed, windowScope, phone, name, area, jobSize, when, details };
  },
};

/** Validate raw form values; returns typed data or the first error per field (in field order). */
export function validate<T>(
  schema: Schema<T>,
  input: unknown,
): { success: true; data: T } | { success: false; errors: FieldErrors } {
  const found: FieldErrors = {};
  const data = schema.check(input && typeof input === "object" ? (input as Raw) : {}, found);
  if (Object.keys(found).length === 0) return { success: true, data };
  const errors: FieldErrors = {};
  for (const f of schema.fields) if (found[f]) errors[f] = found[f];
  return { success: false, errors };
}
