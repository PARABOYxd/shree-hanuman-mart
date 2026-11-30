import * as z from "zod/mini";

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
  { value: "furniture", label: "Old furniture / Wood" },
  { value: "bottles", label: "Glass bottles" },
  { value: "machinery", label: "Machines" },
  { value: "other", label: "Mixed / Other" },
] as const;

/** Place to be cleared. One choice. */
export const PROPERTY_TYPES = [
  { value: "room", label: "Room" },
  { value: "flat", label: "Flat / House" },
  { value: "office", label: "Office" },
  { value: "shop", label: "Shop" },
  { value: "godown", label: "Godown / Warehouse" },
  { value: "factory", label: "Factory" },
  { value: "building", label: "Whole building" },
] as const;

type Values<T extends readonly { value: string }[]> = T[number]["value"];
const values = <T extends readonly { value: string }[]>(list: T) =>
  list.map((o) => o.value) as unknown as [Values<T>, ...Values<T>[]];

export type BusinessType = Values<typeof BUSINESS_TYPES>;
export type ScrapCategory = Values<typeof SCRAP_CATEGORIES>;
export type ScrapChoice = Values<typeof SCRAP_CHOICES>;
export type PropertyType = Values<typeof PROPERTY_TYPES>;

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
/* Field helpers                                                              */
/* -------------------------------------------------------------------------- */

const requiredText = (missing: string, min: number, max: number, tooShort = "Please write a little more.") =>
  z.string().check(
    z.trim(),
    z.minLength(1, missing),
    z.minLength(min, tooShort),
    z.maxLength(max, `Please keep it under ${max} characters.`),
  );

const optionalText = (max: number) =>
  z.optional(z.string().check(z.trim(), z.maxLength(max, `Please keep it under ${max} characters.`)));

const name = requiredText("Please write your name.", 2, 60, "Please write your full name.");
const area = requiredText("Please write your area (e.g. Dadar West).", 2, 120);

/* -------------------------------------------------------------------------- */
/* Form schemas — only what is needed to reply on WhatsApp                     */
/* -------------------------------------------------------------------------- */

export const bulkScrapSchema = z.object({
  name,
  scrapTypes: z.array(z.enum(values(SCRAP_CHOICES))).check(z.minLength(1, "Tap at least one thing you want to sell.")),
  area,
  quantity: optionalText(60),
  details: optionalText(500),
});

export const propertyClearanceSchema = z.object({
  name,
  propertyType: z.enum(values(PROPERTY_TYPES), "Tap the place you want cleared."),
  area,
  details: optionalText(500),
});

export const generalEnquirySchema = z.object({
  name,
  message: requiredText("Please write your message.", 5, 500),
});

export type BulkScrapLead = z.infer<typeof bulkScrapSchema>;
export type PropertyClearanceLead = z.infer<typeof propertyClearanceSchema>;
export type GeneralEnquiryLead = z.infer<typeof generalEnquirySchema>;

export type FieldErrors = Record<string, string>;

/** Validate raw form values; returns typed data or first error per field. */
export function validate<S extends z.ZodMiniType>(
  schema: S,
  input: unknown,
): { success: true; data: z.infer<S> } | { success: false; errors: FieldErrors } {
  const result = schema.safeParse(input);
  if (result.success) return { success: true, data: result.data as z.infer<S> };
  const flat = z.flattenError(result.error);
  const errors: FieldErrors = {};
  for (const [field, messages] of Object.entries(flat.fieldErrors) as [string, string[] | undefined][]) {
    if (messages?.[0]) errors[field] = messages[0];
  }
  if (flat.formErrors[0]) errors._form = flat.formErrors[0];
  return { success: false, errors };
}
