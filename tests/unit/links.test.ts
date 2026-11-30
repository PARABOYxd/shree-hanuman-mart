import { describe, expect, it } from "vitest";
import { goLinks, reviewTarget, googleReviewUrl } from "@/config/links";

describe("print short links", () => {
  it("sends board, pamphlet and card QR scans to WhatsApp with their source", () => {
    for (const [slug, where] of [["board", "shop board"], ["pamphlet", "pamphlet"], ["card", "visiting card"]] as const) {
      const t = goLinks[slug].target;
      expect(t.startsWith("https://wa.me/919821816308?text=")).toBe(true);
      expect(decodeURIComponent(t)).toContain(`Scanned the QR on your ${where}`);
    }
  });

  it("tags print visits to the website", () => {
    expect(goLinks.site.target).toMatch(/utm_source=print&utm_medium=qr$/);
  });

  it("falls back to the business on Google until a review link is set", () => {
    if (googleReviewUrl) expect(reviewTarget()).toBe(googleReviewUrl);
    else expect(reviewTarget()).toMatch(/^https:\/\/www\.google\.com\/search\?q=Shree%20Hanuman%20Mart/);
  });
});
