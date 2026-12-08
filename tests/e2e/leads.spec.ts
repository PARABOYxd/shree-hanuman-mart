import { expect, test, type Page } from "@playwright/test";

/** Stub wa.me so tests never leave the machine, and capture the opened URL. */
async function stubWhatsApp(page: Page) {
  await page.context().route("https://wa.me/**", (route) => route.fulfill({ status: 200, body: "whatsapp stub" }));
}

/** The client guard rejects forms submitted faster than a human could fill them. */
const humanPause = (page: Page) => page.waitForTimeout(2700);

async function fillBulk(page: Page) {
  const form = page.locator("#quote form");
  await form.getByText("Iron / Steel", { exact: true }).click();
  await form.getByText("Glass bottles", { exact: true }).click();
  await form.getByLabel("Your name").fill("Ravi Kumar");
  await form.getByLabel("Mobile number").fill("98765 43210");
  await form.getByLabel("Your area").fill("Mahim West");
  await form.getByLabel(/How much/).fill("2 tempo");
  return form;
}

test("sell-scrap form is short and blocks incomplete submissions", async ({ page }) => {
  await page.goto("/bulk-scrap");
  const form = page.locator("#quote form");
  for (const gone of [/email/i, /company/i, /PIN code/i, /date/i]) {
    await expect(form.getByLabel(gone)).toHaveCount(0);
  }
  await form.getByRole("button", { name: /send on whatsapp/i }).click();
  await expect(form.getByRole("alert").first()).toContainText("fields need attention");
  await expect(form.getByText("Tap at least one thing you want to sell.")).toBeVisible();
  await expect(form.getByText("Please write your name.")).toBeVisible();
  await expect(form.getByText("Please write your mobile number.")).toBeVisible();
  await expect(page).toHaveURL(/\/bulk-scrap$/);
});

test("a valid sell-scrap enquiry opens WhatsApp with the lead and shows the reference", async ({ page }) => {
  await stubWhatsApp(page);
  await page.goto("/bulk-scrap?utm_source=google&utm_campaign=bulk");
  const form = await fillBulk(page);
  await humanPause(page);

  const popupPromise = page.waitForEvent("popup");
  await form.getByRole("button", { name: /send on whatsapp/i }).click();
  const popup = await popupPromise;
  const text = decodeURIComponent(new URL(popup.url()).searchParams.get("text") ?? "");
  expect(popup.url()).toContain("https://wa.me/919821816308");
  expect(text).toContain("*Name:* Ravi Kumar");
  expect(text).toContain("*Mobile:* 9876543210");
  expect(text).toContain("*Scrap:* Iron / Steel, Glass bottles");
  expect(text).toContain("*Approx quantity:* 2 tempo");
  expect(text).toContain("*Area:* Mahim West");
  expect(text).toContain("Page: /bulk-scrap");
  expect(text).toContain("Campaign: source=google, campaign=bulk");
  const ref = text.match(/Ref: (SHM-\d{6}-[A-Z0-9]{4})/)?.[1];
  expect(ref).toBeTruthy();

  await expect(page).toHaveURL(/\/thank-you$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your enquiry is ready in WhatsApp");
  await expect(page.getByText(ref!)).toBeVisible();
  await expect(page.getByRole("link", { name: "Open WhatsApp again" })).toHaveAttribute("href", popup.url());
});

test("submitting the same enquiry twice does not create a duplicate", async ({ page }) => {
  await stubWhatsApp(page);
  await page.goto("/bulk-scrap");
  let form = await fillBulk(page);
  await humanPause(page);
  const popupPromise = page.waitForEvent("popup");
  await form.getByRole("button", { name: /send on whatsapp/i }).click();
  await popupPromise;
  await expect(page).toHaveURL(/\/thank-you$/);

  let popups = 0;
  page.on("popup", () => popups++);
  await page.goto("/bulk-scrap");
  form = await fillBulk(page);
  await humanPause(page);
  await form.getByRole("button", { name: /send on whatsapp/i }).click();
  await expect(form.getByRole("status")).toContainText("already prepared this enquiry");
  expect(popups).toBe(0);
  await expect(page).toHaveURL(/\/bulk-scrap$/);
});

test("clearance form sends job type, size and timing on WhatsApp", async ({ page }) => {
  await stubWhatsApp(page);
  await page.goto("/property-clearance");
  const form = page.locator("#quote form");
  await form.getByText("Godown / warehouse clearance", { exact: true }).click();
  await form.getByLabel("Your name").fill("Asha Patel");
  await form.getByLabel("Mobile number").fill("+91 91234 56789");
  await form.getByLabel("Your area").fill("Bhiwandi");
  await expect(form.getByLabel(/Job size/)).toHaveAttribute("placeholder", "e.g. 3,000 sq ft");
  await form.getByLabel(/Job size/).fill("3,000 sq ft");
  await form.getByText("Within a week", { exact: true }).click();
  await form.getByLabel(/Anything else/).fill("Old cartons, steel racks and two almirahs");
  await humanPause(page);

  const popupPromise = page.waitForEvent("popup");
  await form.getByRole("button", { name: /send on whatsapp/i }).click();
  const popup = await popupPromise;
  const text = decodeURIComponent(new URL(popup.url()).searchParams.get("text") ?? "");
  expect(text).toContain("I need a quote for: Godown / warehouse clearance.");
  expect(text).toContain("*Job type:* Godown / warehouse clearance");
  expect(text).toContain("*Job size:* 3,000 sq ft");
  expect(text).toContain("*When:* Within a week");
  expect(text).toContain("*Details:* Old cartons, steel racks and two almirahs");
  await expect(page).toHaveURL(/\/thank-you$/);
});

test("clearance form needs a job type", async ({ page }) => {
  await page.goto("/property-clearance");
  const form = page.locator("#quote form");
  await form.getByRole("button", { name: /send on whatsapp/i }).click();
  await expect(form.getByText("Tap the kind of job.")).toBeVisible();
});

test("a CTA link pre-selects the job type in the quote form", async ({ page }) => {
  await page.goto("/?job=window-removal#quote");
  const form = page.locator("#quote form");
  await expect(form.getByRole("radio", { name: "Window removal" })).toBeChecked();
  await expect(form.getByLabel(/Job size/)).toHaveAttribute("placeholder", "e.g. 12 windows");

  await page.goto("/services/redevelopment-clearance");
  await expect(page.locator("#quote form").getByRole("radio", { name: "Redevelopment (society)" })).toBeChecked();
  await expect(page.getByRole("link", { name: "Request a building visit" })).toHaveAttribute("href", /\?job=redevelopment#quote$/);
});
