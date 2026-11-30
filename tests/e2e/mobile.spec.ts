import { expect, test } from "@playwright/test";

const widths = [360, 375, 390, 430, 768];
const paths = ["/", "/bulk-scrap", "/services/office-scrap-clearance", "/materials/copper-scrap", "/contact", "/blog/how-to-segregate-metal-scrap"];

test.describe("mobile layout", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile-only checks");

  test("sticky contact bar offers call, WhatsApp and quote", async ({ page }) => {
    await page.goto("/");
    const bar = page.locator("div.fixed.bottom-0").filter({ hasText: "Get a quote" });
    await expect(bar).toBeVisible();
    await expect(bar.getByRole("link", { name: "Call" })).toHaveAttribute("href", "tel:+919821816308");
    await expect(bar.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", /^https:\/\/wa\.me\/919821816308/);
    await expect(page.getByRole("button", { name: "Open menu" })).toBeInViewport();
  });

  test("Get a quote scrolls to the form on the same page, or opens the form page", async ({ page }) => {
    await page.goto("/services/warehouse-clearance");
    const bar = page.locator("div.fixed.bottom-0").filter({ hasText: "Get a quote" });
    await bar.getByRole("link", { name: "Get a quote" }).click();
    await expect(page).toHaveURL(/\/services\/warehouse-clearance#quote$/);
    await expect(page.locator("#quote")).toHaveClass(/quote-flash/);
    await expect(page.locator("#quote form")).toBeInViewport({ ratio: 0.1 });
    await expect(page.locator("#quote-title")).toBeFocused();

    await page.goto("/about");
    await page.locator("div.fixed.bottom-0").getByRole("link", { name: "Get a quote" }).click();
    await expect(page).toHaveURL(/\/bulk-scrap#quote$/);
  });

  test("bottom bar buttons share one style", async ({ page }) => {
    await page.goto("/");
    const bg = await page
      .locator("div.fixed.bottom-0 a")
      .evaluateAll((els) => els.map((e) => getComputedStyle(e).backgroundColor));
    expect(new Set(bg).size).toBe(1);
  });

  for (const width of widths) {
    test(`no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      for (const path of paths) {
        await page.goto(path);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, `${path} @ ${width}px`).toBeLessThanOrEqual(0);
      }
      await expect(page.getByRole("button", { name: "Open menu" })).toBeInViewport({ ratio: 1 });
    });
  }
});
