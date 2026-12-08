import { describe, expect, it } from "vitest";
import {
  bulkScrapSchema,
  normalizeMobile,
  generalEnquirySchema,
  propertyClearanceSchema,
  scrapChoiceFor,
  SCRAP_CATEGORIES,
  validate,
} from "@/schemas/lead.schema";

describe("bulkScrapSchema (simple sell-scrap form)", () => {
  const ok = { name: "Ravi Kumar", phone: "98765 43210", scrapTypes: ["iron", "copper"], area: "Dadar West", quantity: "", details: "" };

  it("accepts name + mobile + at least one scrap type + area; the rest is optional", () => {
    expect(validate(bulkScrapSchema, ok).success).toBe(true);
    expect(validate(bulkScrapSchema, { name: "Ravi", phone: "9876543210", scrapTypes: ["raddi"], area: "Mahim" }).success).toBe(true);
  });

  it("asks for the required things in plain words", () => {
    const r = validate(bulkScrapSchema, { name: "", phone: "", scrapTypes: [], area: "" });
    expect(r.success).toBe(false);
    if (!r.success) {
      expect(r.errors.name).toBe("Please write your name.");
      expect(r.errors.phone).toBe("Please write your mobile number.");
      expect(r.errors.scrapTypes).toBe("Tap at least one thing you want to sell.");
      expect(r.errors.area).toMatch(/write your area/);
    }
  });

  it("rejects unknown scrap types and over-long text", () => {
    expect(validate(bulkScrapSchema, { ...ok, scrapTypes: ["gold"] }).success).toBe(false);
    expect(validate(bulkScrapSchema, { ...ok, details: "x".repeat(501) }).success).toBe(false);
  });

  it("has no email or other heavy fields", () => {
    expect([...bulkScrapSchema.fields].sort()).toEqual(["area", "details", "name", "phone", "quantity", "scrapTypes"]);
  });

  it("checks the mobile number", () => {
    const r = validate(bulkScrapSchema, { ...ok, phone: "12345" });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.errors.phone).toBe("Please write a 10-digit mobile number.");
    const good = validate(bulkScrapSchema, ok);
    expect(good.success && good.data.phone).toBe("9876543210");
  });
});

describe("propertyClearanceSchema", () => {
  it("needs the job type, name and area; size and timing are optional", () => {
    expect(validate(propertyClearanceSchema, { name: "Asha", phone: "9876543210", jobType: "flat", area: "Bandra" }).success).toBe(true);
    const r = validate(propertyClearanceSchema, { name: "Asha", phone: "9876543210", area: "Bandra" });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.errors.jobType).toBe("Tap the kind of job.");
    const bad = validate(propertyClearanceSchema, { name: "Asha", phone: "9876543210", jobType: "gold", area: "Bandra" });
    expect(bad.success).toBe(false);
    const full = validate(propertyClearanceSchema, { name: "Asha", phone: "9876543210", jobType: "redevelopment", jobSize: "40 flats", when: "month", area: "Dadar" });
    expect(full.success && full.data).toMatchObject({ jobType: "redevelopment", jobSize: "40 flats", when: "month" });
    const oddWhen = validate(propertyClearanceSchema, { name: "Asha", phone: "9876543210", jobType: "flat", when: "yesterday", area: "Dadar" });
    expect(oddWhen.success && oddWhen.data.when).toBeUndefined();
  });
});

describe("generalEnquirySchema", () => {
  it("needs a name and a short message", () => {
    expect(validate(generalEnquirySchema, { name: "Asha", phone: "9876543210", message: "Do you buy old ACs?" }).success).toBe(true);
    expect(validate(generalEnquirySchema, { name: "Asha", phone: "9876543210", message: "hi" }).success).toBe(false);
  });
});

describe("scrapChoiceFor", () => {
  it("maps every catalogue category to a form chip", () => {
    for (const c of SCRAP_CATEGORIES) expect(scrapChoiceFor(c.value), c.value).toBeTruthy();
    expect(scrapChoiceFor("cardboard")).toBe("raddi");
    expect(scrapChoiceFor("brass")).toBe("copper");
  });
});

describe("normalizeMobile", () => {
  it("accepts common ways of writing an Indian mobile number", () => {
    for (const v of ["9876543210", "98765 43210", "+91 98765-43210", "919876543210", "09876543210"]) {
      expect(normalizeMobile(v), v).toBe("9876543210");
    }
  });
  it("rejects landlines, short numbers and junk", () => {
    for (const v of ["", "12345", "1234567890", "022 2444 5566", "abc"]) expect(normalizeMobile(v), v).toBe("");
  });
});
