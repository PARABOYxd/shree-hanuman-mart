import { afterEach, describe, expect, it, vi } from "vitest";
import { leadRow, sourceFromReferrer } from "@/lib/tracking";

describe("traffic source", () => {
  const own = "www.shreehanumanmart.com";
  it.each([
    ["", "direct"],
    ["https://www.google.com/", "google"],
    ["https://www.google.co.in/search?q=x", "google"],
    ["https://gemini.google.com/app", "gemini"],
    ["https://chatgpt.com/", "chatgpt"],
    ["https://www.perplexity.ai/search", "perplexity"],
    ["https://www.bing.com/", "bing"],
    ["https://l.instagram.com/", "instagram"],
    ["https://m.facebook.com/", "facebook"],
    ["https://www.justdial.com/x", "justdial"],
    ["https://www.shreehanumanmart.com/about", "direct"],
    ["https://some-blog.example/post", "some-blog.example"],
  ])("%s → %s", (ref, expected) => {
    expect(sourceFromReferrer(ref, own)).toBe(expected);
  });
});

describe("lead row", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("flattens a lead with readable item names and visit context", () => {
    window.sessionStorage.setItem("vm:source", JSON.stringify({ source: "google", landing: "/service-areas/mumbai/dadar" }));
    const row = leadRow("bulk", "SHM-261201-AB12", { name: "Ravi", scrapTypes: ["iron", "raddi"], area: "Dadar", quantity: "2 tempo" }, "Homepage");
    expect(row).toMatchObject({
      type: "lead",
      reference: "SHM-261201-AB12",
      kind: "bulk",
      name: "Ravi",
      items: "Iron / Steel, Raddi / Paper / Carton",
      area: "Dadar",
      quantity: "2 tempo",
      context: "Homepage",
      source: "google",
      landing: "/service-areas/mumbai/dadar",
    });
    expect(["mobile", "desktop"]).toContain(row.device);
  });

  it("uses the UTM source over the referrer (e.g. QR codes)", () => {
    window.sessionStorage.setItem("vm:utm", JSON.stringify({ utm_source: "print", utm_medium: "qr" }));
    const row = leadRow("property", "SHM-1", { name: "Asha", propertyType: "godown", area: "Mahim" });
    expect(row.items).toBe("Godown / Warehouse");
    expect(row.source).toBe("print");
    expect(row.medium).toBe("qr");
  });
});
