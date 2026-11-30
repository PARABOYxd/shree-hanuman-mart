# Owner checklist — information needed before launch

The website does not invent business facts. Everything below is either missing or needs your confirmation. Most items are a single edit in `src/config/site.ts`. Every placeholder in the code is marked `TODO(owner)`.

## Must confirm before launch

| # | Item | Where | Current state |
|---|---|---|---|
| 1 | Production domain | `site.ts` → `url`, and `NEXT_PUBLIC_SITE_URL` | **Done:** `https://www.shreehanumanmart.com` (.org and .online redirect to it). Connect in Vercel and turn on auto-renewal |
| 2 | Calls go to the same number as WhatsApp (+91 98218 16308)? | `site.ts` → `contact.phone` | Assumed yes |
| 3 | The four "Why Shree Hanuman Mart" commitments are true in practice | `site.ts` → `commitments` | Drafted, unconfirmed |
| 4 | Every service listed is actually offered | `data/services.ts` → `published` | All 12 published |
| 5 | Every material listed is actually bought | `data/materials.ts` → `published` | All 13 published |
| 6 | E-waste: do you hold registration under the E-Waste (Management) Rules, 2022? | `site.ts` → `compliance.eWasteRegistration` | `null`. Pages say "ask us first" and claim no authorisation |
| 7 | Privacy policy and terms reviewed by a legal adviser | `app/privacy-policy`, `app/terms-and-conditions` | Drafted |

## Adds trust and local SEO once provided

| # | Item | Where | Effect when filled |
|---|---|---|---|
| 8 | Business / yard address | `site.ts` → `address` | **Done:** Shop No. 1, Mogal Lane, Opp. United Industrial Estate, Mahim (W), Mumbai 400016 (from shop board). Map, footer and `RecyclingCenter` schema are live |
| 9 | Business email | `site.ts` → `contact.email` | Email links on the contact page and in the footer |
| 10 | Working days and hours | `site.ts` → `businessHours` | **Done:** Mon–Sat 9 AM–8 PM, Sunday 9 AM–6 PM (keep identical to Google Business Profile) |
| 11 | Primary city and coverage summary | `site.ts` → `primaryCity`, `coverageSummary` | **Done:** all of Mumbai, core area Lower Parel to Khar Road (confirmed 30 Nov 2026) |
| 12 | Registered legal name, GSTIN (if it should be shown) | `site.ts` → `legalName`, `gstin` | Footer and schema |
| 13 | Social profiles and Google Business Profile URL | `site.ts` → `socialLinks` | `sameAs` in schema |
| 14 | Review the 33 Mumbai area pages, 8 Mumbai service pages and 4 Mumbai material pages for accuracy | `src/data/areas/*.ts` | Set `published: false` on any area you do not want enquiries from. New areas/cities: copy an existing entry |
| 15 | Company history | `site.ts` → `foundedYear`, `shopName` | **Done:** Shree Hanuman Metal & Paper Mart, since 1998 (Justdial). Team, vehicles and facilities still omitted |
| 16 | Photos of your own yard, vehicles, team and past clearances | `public/images`, `data/images.ts` | Replaces the Unsplash stock photos (licensed for commercial use) |
| 17 | GA4 measurement ID and Search Console token | Vercel environment variables | Turns on analytics and verification |

## Urgent outside the website

- **Justdial lists the shop as "Hanuman Metal Paper Mart (Closed Down)"** (last updated July 2023). Claim the listing and mark it open, otherwise customers and Google see a closed business. Add Shree Hanuman Mart as the brand.
- **Google Business Profile**: create or claim it with exactly the address above, phone +91 98218 16308, and the website URL. The name, address and phone must match the site everywhere (Justdial, IndiaMART, Google).
- **Shop landline** on the board is partly hidden in the photo. Send it if it should be shown.

## New since the Mumbai / competitor-strategy update

| Item | Where | Notes |
|---|---|---|
| Confirm you run **housing society scrap drives** | `data/services.ts` → `society-scrap-drive` | Published; set `published: false` if not offered |
| Confirm you offer **annual scrap contracts** | `data/services.ts` → `annual-scrap-contract` | Published; set `published: false` if not offered |
| **Scrap rates** (optional, high search demand) | `src/data/rates.ts` | `/scrap-rates` stays hidden until you enter real rates; it auto-hides again if not updated for 14 days |
| Native-speaker review of Hindi and Marathi pages | `src/data/lang-pages.ts` | 7 pages each under `/hi` and `/mr` |
| Review 10 new Mumbai blog posts | `src/data/blog-mumbai.ts` | 4 in Hinglish, 6 in English |
| Thane / Navi Mumbai coverage | — | Not added. Confirm if you collect there and pages can be added |

## Drafts written for you to check (30 Nov 2026)

| What | Where | Draft text |
|---|---|---|
| Pickup promises (shown on homepage trust section, every quick answer, llms.txt) | `src/config/site.ts` → `pickupPromises` | Free pickup on order · Weighed on a digital scale in front of you · Paid on the spot — cash or UPI · Same-day or next-day pickup across most of Mumbai |
| Home Scrap Pickup steps | `src/data/services.ts` → `home-scrap-pickup` | "weigh everything in front of you and pay on the spot" |
| 7 new item pages | `src/data/materials-items.ts` | Old AC & appliances, battery, computer & laptop, cable & wire, glass bottles, wooden furniture, drums & barrels |
| 5 new guides | `src/data/blog-items.ts` | Sell old AC, batteries, computers & laptops, cable & wire, home scrap checklist |

Delete or edit any line that is not true. Rates, GST and pickup counts are intentionally not mentioned anywhere.

## Content to review

- Each service and material page: check the "What we take" lists and FAQ answers match how you work. Examples include confidential paper, oil-filled transformers and concrete debris.
- The four blog articles in `src/data/blog.ts`.
- Documentation you can provide to business sellers, such as invoices or weighment slips, which `industrial-scrap-buying` currently leaves open.
