import { expect, test } from "@playwright/test";
import { services } from "../../src/data/services";
import { materials } from "../../src/data/materials";

const WA = "https://wa.me/919821816308";

test("homepage loads with the primary heading and conversion actions", async ({ page }) => {
  const res = await page.goto("/");
  expect(res?.status()).toBe(200);
  await expect(page).toHaveTitle(/Shree Hanuman Mart/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Bulk scrap dealer");
  await expect(page.locator("#quote form")).toBeVisible();
});

test("homepage shows the dated rates strip and three service cards", async ({ page }) => {
  await page.goto("/");
  const strip = page.locator("section[aria-labelledby='rates-strip-title']");
  await expect(strip.getByRole("heading")).toContainText("Scrap rates today");
  await expect(strip.getByRole("link", { name: "All rates" })).toHaveAttribute("href", "/scrap-rates");
  const cards = page.locator("section[aria-labelledby='services-title'] h3");
  await expect(cards).toHaveText(["Clearance", "Dismantling & window removal", "Bulk scrap buying"]);
});

test("navigation works", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Contact us");
  } else {
    const nav = page.getByRole("navigation", { name: "Main" });
    await nav.getByRole("link", { name: "Services" }).hover();
    await nav.getByRole("link", { name: "Warehouse Clearance" }).click();
    await expect(page).toHaveURL(/\/services\/warehouse-clearance$/);
    await nav.getByRole("link", { name: "Materials We Buy" }).click();
    await expect(page).toHaveURL(/\/materials$/);
  }
});

test("all service pages load", async ({ request }) => {
  for (const s of services.filter((x) => x.published)) {
    const res = await request.get(`/services/${s.slug}`);
    expect(res.status(), s.slug).toBe(200);
    expect(await res.text()).toContain(s.h1.replace(/&/g, "&amp;"));
  }
});

test("all material pages load", async ({ request }) => {
  for (const m of materials.filter((x) => x.published)) {
    const res = await request.get(`/materials/${m.slug}`);
    expect(res.status(), m.slug).toBe(200);
  }
});

test("retired area × service and scrap-buyers pages 301 to the right page", async ({ request }) => {
  const cases: [string, string][] = [
    ["/service-areas/mumbai/dadar/cardboard-scrap", "/service-areas/mumbai/dadar"],
    ["/service-areas/mumbai/mahim/shop-clearance", "/service-areas/mumbai/mahim"],
    ["/scrap-buyers/mumbai/paper-scrap", "/materials/paper-scrap"],
    ["/scrap-buyers/mumbai/office-furniture", "/materials/office-furniture"],
    ["/scrap-buyers/mumbai", "/service-areas/mumbai"],
    ["/scrap-buyers", "/service-areas/mumbai"],
    ["/service-areas/mumbai/khar/demolition-scrap", "/service-areas/mumbai/khar"],
    ["/service-areas/mumbai/copper-scrap", "/materials/copper-scrap"],
  ];
  for (const [from, to] of cases) {
    const res = await request.get(from, { maxRedirects: 0 });
    expect(res.status(), from).toBe(308);
    expect(res.headers()["location"], from).toBe(to);
    expect((await request.get(to)).status(), to).toBe(200);
  }
});

test("sitemap lists no retired URLs and kept pages still load directly", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml).not.toContain("/scrap-buyers");
  expect(xml).not.toMatch(/\/service-areas\/[^/<]+\/[^/<]+\/[^/<]+<\/loc>/);
  for (const path of ["/service-areas/mumbai/mahim", "/service-areas/mumbai/godown-clearance"]) {
    const res = await request.get(path, { maxRedirects: 0 });
    expect(res.status(), path).toBe(200);
  }
});

test("WhatsApp CTAs open the configured number", async ({ page }) => {
  await page.goto("/services/bulk-scrap-buying");
  const links = page.locator('a[href^="https://wa.me/"]');
  expect(await links.count()).toBeGreaterThan(2);
  for (const href of await links.evaluateAll((els) => els.map((e) => e.getAttribute("href")))) {
    expect(href?.startsWith(WA)).toBe(true);
  }
  await expect(page.locator('a[href="tel:+919821816308"]').first()).toBeAttached();
});

test("invalid routes return 404", async ({ page }) => {
  for (const path of ["/does-not-exist", "/services/not-a-service", "/materials/gold", "/service-areas/pune", "/service-areas/mumbai/andheri"]) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(404);
  }
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page could not be found");
});

test("Mumbai and its localities are published and linked", async ({ page }) => {
  const res = await page.goto("/service-areas/mumbai");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Scrap buying and clearance in Mumbai");
  await expect(page.getByRole("heading", { name: "Core area: Lower Parel to Khar" })).toBeVisible();
  for (const area of ["Andheri East", "Kurla", "Chembur", "Fort & Nariman Point"]) {
    await expect(page.locator("main").getByRole("link", { name: area, exact: true })).toBeVisible();
  }
  await page.locator("main").getByRole("link", { name: /^Bandra/ }).first().click();
  await expect(page).toHaveURL(/\/service-areas\/mumbai\/bandra$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Scrap buyers and clearance in Bandra");
  await expect(page.getByText("Bandra Kurla Complex (BKC)")).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/service-areas\/mumbai\/bandra$/);
  await expect(page.getByRole("link", { name: "Scrap buyers in Mahim" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Scrap buyers in Khar" })).toBeVisible();
});

test("Mumbai service pages are published", async ({ request }) => {
  for (const path of ["/service-areas/mumbai/office-scrap-clearance", "/service-areas/mumbai/godown-clearance", "/service-areas/mumbai/andheri-east"]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test("Hindi and Marathi pages are served with the right language and hreflang", async ({ page }) => {
  await page.goto("/hi/kabadiwala-near-me");
  await expect(page.locator('[lang="hi-IN"]').first()).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("कबाड़ी वाला");
  await expect(page.locator('link[rel="alternate"][hreflang="mr-IN"]')).toHaveAttribute("href", /\/mr\/bhangarwala-near-me$/);
  const wa = await page.getByRole("link", { name: "WhatsApp करें" }).first().getAttribute("href");
  expect(decodeURIComponent(wa ?? "")).toContain("नमस्ते Shree Hanuman Mart");

  await page.goto("/mr");
  await expect(page.locator('[lang="mr-IN"]').first()).toBeVisible();
  await expect(page.locator('link[rel="alternate"][hreflang="en-IN"]')).toHaveAttribute("href", /^https?:\/\/[^/]+\/?$/);

  await page.goto("/materials/copper-scrap");
  await expect(page.locator('link[rel="alternate"][hreflang="hi-IN"]')).toHaveAttribute("href", /\/hi\/copper-scrap$/);
});

test("shop details appear on the contact page with a map", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByText("Shree Hanuman Metal & Paper Mart").first()).toBeVisible();
  await expect(page.getByText(/Mogal Lane/).first()).toBeVisible();
  await expect(page.getByText(/Since 1998/).first()).toBeVisible();
  await expect(page.locator('a[href="tel:+919819027767"]').first()).toBeVisible();
  await expect(page.locator('iframe[title*="Map"]')).toHaveAttribute("src", /400016/);
});

test("rates pages render Mumbai indicative ranges when active", async ({ page }) => {
  const res = await page.goto("/scrap-rates");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Scrap rates in Mumbai");
  await expect(page.getByText("Copper Scrap").first()).toBeVisible();

  const copper = await page.goto("/scrap-rates/copper-scrap");
  expect(copper?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Copper Scrap rate in Mumbai");
});

test("print short links redirect to WhatsApp and Google", async ({ request }) => {
  const board = await request.get("/go/board", { maxRedirects: 0 });
  expect(board.status()).toBe(307);
  expect(decodeURIComponent(board.headers()["location"])).toContain("Scanned the QR on your shop board");
  const review = await request.get("/review", { maxRedirects: 0 });
  expect(review.status()).toBe(307);
  expect(review.headers()["location"]).toMatch(/^https:\/\/(www\.google\.com|g\.page)/);
  expect((await request.get("/go/unknown")).status()).toBe(404);
});

test("legacy URLs redirect permanently", async ({ request }) => {
  const res = await request.get("/about-us", { maxRedirects: 0 });
  expect(res.status()).toBe(308);
  expect(res.headers()["location"]).toBe("/about");
});

test("SEO metadata and structured data are present", async ({ page }) => {
  await page.goto("/services/warehouse-clearance");
  await expect(page).toHaveTitle("Warehouse Clearance — Dead Stock, Racking and Packaging");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /warehouse/i);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/services\/warehouse-clearance$/);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /Warehouse Clearance/);
  await expect(page.locator("h1")).toHaveCount(1);

  const types = await page
    .locator('script[type="application/ld+json"]')
    .evaluateAll((els) => els.flatMap((e) => [JSON.parse(e.textContent ?? "null")].flat().map((d) => d["@type"])));
  expect(types).toEqual(expect.arrayContaining(["RecyclingCenter", "WebSite", "Service", "BreadcrumbList"]));

  await page.goto("/thank-you");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("sitemap.xml lists published pages only", async ({ request }) => {
  const res = await request.get("/sitemap.xml");
  expect(res.status()).toBe(200);
  const xml = await res.text();
  expect(xml).toContain("/services/factory-scrap-clearance</loc>");
  expect(xml).toContain("/materials/e-waste</loc>");
  expect(xml).not.toContain("/thank-you");
});

test("robots.txt references the sitemap", async ({ request }) => {
  const res = await request.get("/robots.txt");
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toMatch(/Sitemap: https?:\/\/.+\/sitemap\.xml/);
  expect(body).toContain("Disallow: /thank-you");
});

test("security headers are sent", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-powered-by"]).toBeUndefined();
});

test("dismantling hub lists every dismantling service and the settlement options", async ({ page }) => {
  const res = await page.goto("/dismantling");
  expect(res?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Dismantling services in Mumbai");
  for (const s of services.filter((x) => x.published && x.group === "dismantling")) {
    await expect(page.locator(`main a[href="/services/${s.slug}"]`).first()).toBeVisible();
  }
  await expect(page.getByRole("heading", { name: "Three ways to settle the job" })).toBeVisible();
  await expect(page.locator("#quote form")).toBeVisible();
});

test("a dismantling service page shows scope, settlement and what we do not do", async ({ page }) => {
  await page.goto("/services/office-dismantling");
  await expect(page.getByRole("heading", { name: "What we take apart and remove" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Three ways to settle the job" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "What we do not do" })).toBeVisible();
});

test("the window removal page states only the owner's answers", async ({ page }) => {
  await page.goto("/services/old-window-removal");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Old window removal and buying in Mumbai");
  await expect(page.getByRole("heading", { name: "Aluminium sliding windows" })).toBeVisible();
  await expect(page.getByLabel("At a glance")).toContainText("No minimum, Lower Parel to Khar");
  await expect(page.locator("main")).toContainText("sold as used windows");
  await expect(page.locator("main")).toContainText("Outside the core area, we take jobs with loads worth ₹5,000 or more.");
  await expect(page.locator("main")).not.toContainText("no fixed minimum");
  await expect(page.locator("main img").first()).not.toHaveAttribute("alt", /wooden/i);
  // We pay for the metal on window jobs, so the labour-charge settlement block is not shown.
  await expect(page.getByRole("heading", { name: "Three ways to settle the job" })).toHaveCount(0);
  await expect(page.locator("main")).not.toContainText(/wooden window|louvre/i);
  await expect(page.locator("#quote form").getByRole("radio", { name: "Window removal" })).toBeChecked();
});

test("the redevelopment page speaks to societies and builders", async ({ page }) => {
  await page.goto("/services/redevelopment-clearance");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Society redevelopment clearance in Mumbai");
  await expect(page.getByRole("heading", { name: "For society secretaries and builders" })).toBeVisible();
  await expect(page.locator("main").getByRole("link", { name: /Old Window Removal/ }).first()).toBeVisible();
  await expect(page.locator('main a[href="/blog/redevelopment-flat-clearance-checklist-mumbai"]').first()).toBeVisible();
});

test("pages outside the core area state the minimum load; core pages do not", async ({ request }) => {
  const far = await (await request.get("/service-areas/mumbai/borivali")).text();
  expect(far).toContain("outside our core area");
  const core = await (await request.get("/service-areas/mumbai/mahim")).text();
  expect(core).not.toContain("outside our core area");
});
