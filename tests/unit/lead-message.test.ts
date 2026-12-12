import { describe, expect, it } from "vitest";
import { siteConfig } from "@/config/site";
import {
  bulkLeadPriority,
  bulkScrapMessage,
  clearanceLeadPriority,
  generateReference,
  propertyClearanceMessage,
  whatsappIntro,
  whatsappUrl,
} from "@/lib/leads/message";
import type { BulkScrapLead } from "@/schemas/lead.schema";

const lead: BulkScrapLead = {
  name: "Ravi Kumar",
  phone: "9876543210",
  scrapTypes: ["copper", "raddi"],
  area: "MIDC Bhosari",
  quantity: "3 tonnes",
  details: "",
};

describe("generateReference", () => {
  it("is date-stamped and uses an unambiguous alphabet", () => {
    const ref = generateReference(new Date(2026, 10, 30), () => 0);
    expect(ref).toBe("SHM-261130-AAAA");
    for (let i = 0; i < 50; i++) expect(generateReference()).toMatch(/^SHM-\d{6}-[A-HJ-NP-Z2-9]{4}$/);
  });
});

describe("bulkScrapMessage", () => {
  const msg = bulkScrapMessage(lead, {
    reference: "SHM-261130-ABCD",
    sourcePage: "/services/bulk-scrap-buying",
    context: "Bulk Scrap Buying",
    utm: { utm_source: "google", utm_campaign: "copper" },
  });

  it("includes labelled fields, reference, source page and campaign", () => {
    expect(msg).toContain(`Hello ${siteConfig.name}, I want to sell scrap.`);
    expect(msg).toContain("*Priority:* HIGH-VALUE BULK");
    expect(msg).toContain("*Name:* Ravi Kumar");
    expect(msg).toContain("*Mobile:* 9876543210");
    expect(msg).toContain("*Scrap:* Copper / Brass, Raddi / Paper / Carton");
    expect(msg).toContain("*Approx quantity:* 3 tonnes");
    expect(msg).toContain("*Area:* MIDC Bhosari");
    expect(msg).toContain("Ref: SHM-261130-ABCD");
    expect(msg).toContain("Page: /services/bulk-scrap-buying (Bulk Scrap Buying)");
    expect(msg).toContain("Campaign: source=google, campaign=copper");
  });

  it("omits empty optional fields", () => {
    expect(msg).not.toContain("*Details:*");
  });
});

describe("propertyClearanceMessage", () => {
  it("uses human labels for the job type, size and timing", () => {
    const msg = propertyClearanceMessage(
      { name: "Asha", phone: "9876543210", jobType: "godown", jobSize: "3,000 sq ft", when: "week", area: "Bhiwandi", details: "Old cartons and racks" },
      { reference: "SHM-1", sourcePage: "/property-clearance" },
    );
    expect(msg).toContain("I need a quote for: Godown / warehouse clearance.");
    expect(msg).toContain("*Priority:* HIGH-VALUE CLEARANCE");
    expect(msg).toContain("*Job type:* Godown / warehouse clearance");
    expect(msg).toContain("*Job size:* 3,000 sq ft");
    expect(msg).toContain("*When:* Within a week");
    expect(msg).toContain("*Details:* Old cartons and racks");
  });

  it("leaves out optional lines that were not filled", () => {
    const msg = propertyClearanceMessage(
      { name: "Asha", phone: "9876543210", jobType: "window-removal", area: "Dadar" },
      { reference: "SHM-1", sourcePage: "/" },
    );
    expect(msg).toContain("*Priority:* STANDARD CLEARANCE");
    expect(msg).toContain("*Job type:* Window removal");
    expect(msg).not.toContain("*Job size:*");
    expect(msg).not.toContain("*When:*");
  });
});

describe("lead priority classification", () => {
  it("flags bulk, high-value scrap and commercial/society clearances", () => {
    expect(bulkLeadPriority({ phone: "9876543210", scrapTypes: ["raddi"], quantity: "30 kg" })).toBe("STANDARD PICKUP");
    expect(bulkLeadPriority({ phone: "9876543210", scrapTypes: ["iron"], quantity: "2 tempo" })).toBe("HIGH-VALUE BULK");
    expect(bulkLeadPriority({ phone: "9876543210", scrapTypes: ["copper"] })).toBe("HIGH-VALUE BULK");
    expect(clearanceLeadPriority({ phone: "9876543210", jobType: "flat", jobSize: "2BHK" })).toBe("STANDARD CLEARANCE");
    expect(clearanceLeadPriority({ phone: "9876543210", jobType: "redevelopment" })).toBe("HIGH-VALUE CLEARANCE");
  });
});

describe("whatsappUrl", () => {
  it("targets the configured number and encodes the message", () => {
    const url = whatsappUrl("Hi & bye\nline");
    expect(url).toBe(`https://wa.me/${siteConfig.contact.whatsapp}?text=Hi%20%26%20bye%0Aline`);
    expect(siteConfig.contact.whatsapp).toBe("919821816308");
  });

  it("builds a topic-specific opener", () => {
    expect(whatsappIntro("copper scrap")).toContain("copper scrap");
  });
});
