import { describe, expect, it } from "vitest";
import {
  bulkScrapSchema,
  generalEnquirySchema,
  propertyClearanceSchema,
  scrapChoiceFor,
  SCRAP_CATEGORIES,
  validate,
} from "@/schemas/lead.schema";

describe("bulkScrapSchema (simple sell-scrap form)", () => {
  const ok = { name: "Ravi Kumar", scrapTypes: ["iron", "copper"], area: "Dadar West", quantity: "", details: "" };

  it("accepts name + at least one scrap type + area; the rest is optional", () => {
    expect(validate(bulkScrapSchema, ok).success).toBe(true);
    expect(validate(bulkScrapSchema, { name: "Ravi", scrapTypes: ["raddi"], area: "Mahim" }).success).toBe(true);
  });

  it("asks for the three required things in plain words", () => {
    const r = validate(bulkScrapSchema, { name: "", scrapTypes: [], area: "" });
    expect(r.success).toBe(false);
    if (!r.success) {
      expect(r.errors.name).toBe("Please write your name.");
      expect(r.errors.scrapTypes).toBe("Tap at least one thing you want to sell.");
      expect(r.errors.area).toMatch(/write your area/);
    }
  });

  it("rejects unknown scrap types and over-long text", () => {
    expect(validate(bulkScrapSchema, { ...ok, scrapTypes: ["gold"] }).success).toBe(false);
    expect(validate(bulkScrapSchema, { ...ok, details: "x".repeat(501) }).success).toBe(false);
  });

  it("has no email, phone or other heavy fields", () => {
    expect(Object.keys(bulkScrapSchema.def.shape).sort()).toEqual(["area", "details", "name", "quantity", "scrapTypes"]);
  });
});

describe("propertyClearanceSchema", () => {
  it("needs the place type, name and area", () => {
    expect(validate(propertyClearanceSchema, { name: "Asha", propertyType: "flat", area: "Bandra" }).success).toBe(true);
    const r = validate(propertyClearanceSchema, { name: "Asha", area: "Bandra" });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.errors.propertyType).toBe("Tap the place you want cleared.");
  });
});

describe("generalEnquirySchema", () => {
  it("needs a name and a short message", () => {
    expect(validate(generalEnquirySchema, { name: "Asha", message: "Do you buy old ACs?" }).success).toBe(true);
    expect(validate(generalEnquirySchema, { name: "Asha", message: "hi" }).success).toBe(false);
  });
});

describe("scrapChoiceFor", () => {
  it("maps every catalogue category to a form chip", () => {
    for (const c of SCRAP_CATEGORIES) expect(scrapChoiceFor(c.value), c.value).toBeTruthy();
    expect(scrapChoiceFor("cardboard")).toBe("raddi");
    expect(scrapChoiceFor("brass")).toBe("copper");
  });
});
