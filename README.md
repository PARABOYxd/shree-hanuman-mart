# Shree Hanuman Mart — website

Marketing and lead-generation website for Shree Hanuman Mart (bulk scrap buying and premises clearance).

- **Next.js 16.4 (App Router), React 19.3, TypeScript strict, Tailwind CSS 4**
- **Frontend only.** No database, API routes or server actions. Every page is statically generated and deploys to Vercel as-is.
- **Leads go to WhatsApp.** Forms validate in the browser with Zod. On submit, WhatsApp opens with the enquiry already filled in for **+91 98218 16308**. The visitor sends it, and the site never claims it was sent automatically.

Before launch, read [docs/OWNER_CHECKLIST.md](docs/OWNER_CHECKLIST.md), which lists business facts that still need confirming. Architecture, SEO and test results are in [docs/IMPLEMENTATION_REPORT.md](docs/IMPLEMENTATION_REPORT.md).

## Getting started

```bash
npm install
cp .env.example .env.local   # optional; all variables are optional
npm run dev                  # http://localhost:3000
```

Requires Node.js 20.9 or newer.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / serve it |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | Generates route types (`next typegen`) then runs `tsc --noEmit` |
| `npm test` | Vitest unit and integration tests |
| `npm run test:e2e` | Playwright end-to-end tests against a production build (desktop + mobile) |
| `npm run check` | lint + typecheck + test + build |

The first time you run the e2e tests, install the browser with `npx playwright install chromium`.

## Where things live

```
src/
  config/site.ts          ← ALL business facts (phone, WhatsApp, address, hours, GSTIN, coverage…)
  config/navigation.ts    menus, derived from the catalogue
  data/services.ts        12 service pages (content + publish switch)
  data/materials.ts       13 material pages
  data/locations.ts       programmatic SEO cities and city×service / city×material entries
  data/blog.ts            articles
  data/faqs.ts            general FAQs
  data/images.ts          image registry (alt text, dimensions, source/licence)
  schemas/lead.schema.ts  Zod schemas + option lists for the three forms
  lib/leads/              WhatsApp message builder, delivery channel abstraction, spam/duplicate guards
  lib/pseo.ts             publishing gates for location pages
  lib/seo/                metadata builder and JSON-LD builders
  lib/analytics.ts        GA4 adapter (consent-gated, strips personal data)
  components/             layout / sections / forms / seo / shared
  app/                    routes, sitemap.ts, robots.ts, opengraph-image.tsx
tests/unit, tests/integration, tests/e2e
```

## Common edits

- **Business details**: edit `src/config/site.ts`. Missing values are `null` and the features that need them stay switched off. For example, the map and `LocalBusiness` schema only appear once an address is set.
- **Hide a service or material**: set `published: false`. The page then returns 404 and drops out of menus, internal links and the sitemap.
- **Add a service-area city**: add an entry to `src/data/locations.ts` using the template in that file. A page is only built when it passes the gates in `src/lib/pseo.ts`:
  - coverage is confirmed
  - local content is at least 120 words
  - at least one covered area is listed
  - at least two local FAQs are written

  Never add a city the business does not actually serve.
- **Add an article**: append it to `src/data/blog.ts`.
- **Replace stock photos**: put new `.webp` files in `public/images/` and update `src/data/images.ts`. Photos of your own yard, vehicles and team build the most trust.

## Deployment (Vercel)

1. Push the repository to GitHub and import it in Vercel. The framework preset is Next.js and no build settings need changing.
2. Set environment variables, all optional:
   - `NEXT_PUBLIC_SITE_URL`: the production domain, e.g. `https://www.shreehanumanmart.in`
   - `NEXT_PUBLIC_GA_ID`: GA4 measurement ID. Leaving it empty disables analytics and the cookie banner.
   - `NEXT_PUBLIC_GSC_VERIFICATION`: Search Console HTML-tag token
3. **Domain**: in Vercel, open Project → Settings → Domains, add the apex and `www` domains, and set the DNS records Vercel shows at your registrar. Choose one canonical host (for example `www`) and redirect the other to it. Make sure `NEXT_PUBLIC_SITE_URL` matches the canonical host.
4. Preview deployments automatically serve a `robots.txt` that blocks crawling, so only production is indexed.

No database or migrations are needed.

### Google Search Console

1. Add a **Domain** property using DNS verification (recommended), or a URL-prefix property using the HTML tag. For the HTML tag, put the token in `NEXT_PUBLIC_GSC_VERIFICATION` and redeploy.
2. Submit `https://<your-domain>/sitemap.xml`.
3. Use URL Inspection on the homepage and a service page to confirm they can be indexed.

### Google Analytics 4

1. Create a GA4 property and web data stream, then copy the measurement ID (`G-…`) into `NEXT_PUBLIC_GA_ID`.
2. Visitors see a consent banner. GA only loads after they accept.
3. Events sent: `phone_click`, `whatsapp_click`, `enquiry_form_start`, `enquiry_form_submit`, `enquiry_form_success`, `bulk_quote_request` and `property_clearance_request`. Mark `enquiry_form_success`, `phone_click` and `whatsapp_click` as key events (conversions). No names, numbers or messages are ever sent to GA.
