# Shree Hanuman Mart website: implementation report

Status as of 30 Nov 2026. Results below come from runs on the development machine.

## 1. What was built

A complete, statically generated marketing and lead-generation site.

- **Pages**: homepage, services index plus 12 service pages, materials index plus 13 material pages, `/bulk-scrap` and `/property-clearance` conversion landing pages, about, contact, FAQ, a blog index with 4 articles, privacy policy, terms, thank-you, a custom 404 and error boundaries.
- **Lead forms** (three of them, all validated with Zod in the browser):
  - Bulk scrap quotation
  - Complete property clearance
  - General enquiry
- **Programmatic SEO**: data-driven routes for cities, city × service and city × material, protected by publishing gates. These currently publish **zero** pages, because no service area has been verified yet.
- **Technical SEO**: per-page metadata, canonical URLs, Open Graph and Twitter tags, a generated OG image, `sitemap.xml`, `robots.txt`, breadcrumbs and JSON-LD. The JSON-LD types used are Organization, WebSite, Service, BreadcrumbList and Article. LocalBusiness is added automatically once an address is configured.
- **Conversion features**: a sticky Call / WhatsApp / Quote bar on mobile, quote and contact buttons in the hero of every page, a quotation form on every service and material page, and WhatsApp messages prefilled with the page topic.
- **Analytics**: a GA4 adapter that only loads after cookie consent and strips personal data from events.
- **Security**: CSP and security headers, honeypot, time-to-fill check, duplicate and rate guards, and XSS-safe JSON-LD.

### Architecture decisions

| Decision | Reason |
|---|---|
| Frontend only, with no API routes or database | Required by the brief. Leads are handed to WhatsApp (`wa.me/919821816308`). |
| **Cache Components disabled** and classic SSG (`dynamicParams = false`) | In Next 16, Cache Components rejects `dynamicParams` and an empty `generateStaticParams`. Location routes legitimately have zero verified entries, so classic static generation is the correct model. Every page is prerendered at build time. |
| Plain uncontrolled forms with Zod (no React Hook Form) | Three small forms do not justify another dependency. Uncontrolled inputs keep input handling cheap. |
| Photo "upload" happens inside WhatsApp | There is no backend or storage. Visitors attach photos in the chat that the form opens, and the site says so plainly. |
| A `LeadChannel` abstraction (`src/lib/leads/channel.ts`) | A WhatsApp Business API, email or CRM channel can be added later without changing the forms. |
| One small client "island" (`SiteClient`) | It captures UTM parameters, tracks clicks through event delegation and handles consent, so buttons stay server-rendered. |
| City × material pages are canonical at `/scrap-buyers/{city}/{material}` | `/service-areas/{city}/{material}` redirects there permanently (308). This avoids duplicate content. |

### Dependencies

Runtime dependencies are `next`, `react`, `react-dom`, `lucide-react` and `zod`, and nothing else. The redundant `vite-tsconfig-paths` dev dependency was removed because Vite now resolves tsconfig paths natively.

## 2. Lead flow

1. The visitor fills in a form. Errors appear inline per field with `aria-invalid`, and focus moves to the first invalid field.
2. Guards run in this order:
   - A filled honeypot means the submission is dropped silently.
   - A submission under 2.5 s triggers "please check and press again". It is not dropped, because it may be a real visitor using autofill.
   - The same payload within 10 minutes is treated as a duplicate. The visitor sees the earlier reference and an "Open WhatsApp again" link.
   - More than 5 enquiries per hour from one browser are rate-limited, with call and WhatsApp offered instead.
3. A reference is generated (`VM-YYMMDD-XXXX`). The message is built with labelled fields, the source page, the page context and any UTM campaign.
4. `window.open(wa.me/…?text=…)` runs synchronously inside the submit event, which avoids popup blockers. The browser then moves to `/thank-you`. That page shows the reference and an "Open WhatsApp again" button, and states clearly that the visitor must **press send in WhatsApp**.
5. Analytics records `enquiry_form_start`, `enquiry_form_submit`, `enquiry_form_success` and `bulk_quote_request` or `property_clearance_request`. No personal data is included.

**Limitation (inherent to a frontend-only build):** leads are not stored anywhere until the visitor sends the WhatsApp message. The guards run in the browser, so they deter casual bots but not a determined attacker. Server-side validation, storage, rate limiting and email notification need a backend; the channel abstraction is the place to add one.

## 3. SEO

### Pages and indexing

- 49 prerendered routes: 44 HTML pages plus sitemap, robots, OG image and icons.
- The sitemap lists 40 URLs. `/thank-you` is excluded and noindexed. `/service-areas` is noindexed while it has no cities.
- Titles and descriptions are unique. Unit tests enforce this, along with titles of 70 characters or fewer and descriptions of 70–170 characters.
- No prices, ratings, reviews, statistics or certifications appear anywhere. A test fails if rupee prices are ever added.

### Location-page publishing gates (`src/lib/pseo.ts`)

| Page type | Requirements |
|---|---|
| City | `published`, coverage `"confirmed"`, at least 120 words of local content, at least 1 covered area, at least 2 local FAQs, valid slug |
| City × service | Published city, published service, coverage confirmed, at least 80 words of unique content, SEO title and description present |
| City × material | The same rules as city × service |

Duplicates are dropped. Pages that fail a gate are not built, not linked and not listed in the sitemap.

### Keyword map

Search volumes are **unverified**: no keyword tool data was available. Validate them in Google Keyword Planner or Search Console after launch.

| Intent | Keywords | Target page |
|---|---|---|
| Transactional | bulk scrap buyers, sell scrap in bulk, scrap buyers for factories | `/bulk-scrap`, `/services/bulk-scrap-buying` |
| Transactional | industrial scrap buyers, factory scrap buyers | `/services/industrial-scrap-buying` |
| Transactional | old machinery buyers, sell old machine | `/services/old-machinery-buying`, `/materials/old-machinery` |
| Transactional | copper / iron / aluminium / brass / steel scrap buyers | `/materials/*` |
| Transactional | bulk cardboard buyers, plastic scrap buyers | `/materials/cardboard-scrap`, `/materials/plastic-scrap` |
| Commercial | warehouse clearance, godown clearance, office scrap clearance, shop clearance | matching `/services/*` |
| Commercial | room clearance, house / flat clearance, property clearance | `/services/room-clearance`, `/services/property-clearance`, `/property-clearance` |
| Commercial | commercial scrap collection, scheduled scrap pickup | `/services/commercial-scrap-collection` |
| Commercial | construction / demolition scrap buyers | `/services/construction-scrap-clearance` |
| Local | scrap dealers near me, scrap buyers in {city} | `/service-areas/{city}`, `/scrap-buyers/{city}` (once cities are verified) |
| Informational | how to sell industrial scrap, segregate metal scrap, copper scrap value, warehouse clearance checklist | `/blog/*` |

### Research note

This work used the official Next.js 16 documentation bundled in `node_modules/next/dist/docs` for these topics:

- Cache Components
- `generateStaticParams`
- `ensureStatic`
- image `preload`
- JSON-LD
- sitemap
- version 16 breaking changes

**No live audit of competitor websites was carried out in this session.** The page structure follows established patterns for B2B service sites:

- transactional landing pages per service and per material
- a form on every money page
- a click-to-call and WhatsApp bar on mobile
- an informational blog that links to commercial pages

A dedicated review of local competitors in your actual service cities is recommended once those cities are confirmed.

## 4. Security

- **Headers on every route**:
  - Content-Security-Policy: `default-src 'self'`, script sources limited to self and Google Tag Manager, `frame-ancestors 'none'`, `object-src 'none'`
  - HSTS
  - `X-Content-Type-Options`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy`
  - `Permissions-Policy`
  - `X-Powered-By` removed
- The CSP allows `'unsafe-inline'` for scripts. Nonces require per-request rendering, which conflicts with a fully static site.
- JSON-LD escapes `<`. The GA ID is checked against a `G-XXXX` pattern before it is injected into the page.
- There are no secrets. All environment variables are public, optional configuration.

## 5. Test results

| Check | Result |
|---|---|
| `npm run lint` | Pass, 0 problems |
| `npm run typecheck` | Pass |
| `npm test` (Vitest) | **53 / 53 passed**: schemas, message builder, guards, location gates, catalogue integrity, SEO/sitemap/robots, and a form integration test with the real component |
| `npm run build` | Pass, 49 static routes |
| `npm run test:e2e` (Playwright, desktop 1440 px and Pixel 7) | **36 passed**, 6 skipped (mobile-only checks on the desktop project) |

The e2e suite covers:

- Homepage, navigation, all 12 service and 13 material pages
- Bulk form validation
- Successful bulk lead → WhatsApp URL with the correct number and fields → thank-you page showing the reference
- Duplicate submission blocked
- Property clearance form
- WhatsApp and phone links use the configured number
- Status 404 on invalid and unverified location routes
- 308 redirect from `/about-us`
- Metadata, canonical and JSON-LD
- Sitemap, robots and security headers
- No horizontal overflow at 360, 375, 390, 430 and 768 px

## 6. Lighthouse 12 (local production build, `next start`)

| Page | Mobile perf | Desktop perf | A11y / Best practices / SEO | CLS |
|---|---|---|---|---|
| `/` | 92 | 98 | 100 / 100 / 100 | 0 |
| `/bulk-scrap` | 91 | 99 | 100 / 100 / 100 | 0 |
| `/services/warehouse-clearance` | 91 | 99 | 100 / 100 / 100 | 0 |
| `/materials/copper-scrap` | 89 | 99 | 100 / 100 / 100 | 0 |
| `/blog/how-to-segregate-metal-scrap` | 92 | 98 | 100 / 100 / 100 | 0 |

How to read these numbers:

- **Mobile LCP**: the *simulated* value (slow 4G and 4× CPU) is 3.3–3.5 s. The *observed* LCP in the same runs was 0.35–0.85 s, and on every page the LCP element is the H1 text. Removing the hero image preload and switching fonts to `display: optional` did not change the simulated figure, so it comes from the simulation model rather than a render blocker in the page.
- **Real-user Core Web Vitals** should be checked in Search Console or PageSpeed Insights field data after launch.
- **Total Blocking Time** varied between runs on this machine, from 40 to 730 ms on the same page. The typical value was 40–90 ms.
- **JavaScript** is about 180 KB transferred on the homepage, most of it the React and Next.js runtime.

## 7. Remaining TODOs

- Business facts and confirmations: see `docs/OWNER_CHECKLIST.md`.
- Verified service-area cities with genuine local content.
- Replace the Unsplash stock photos (commercially licensed, with sources recorded in `data/images.ts`) with your own.
- Optional future work, which the current structure supports:
  - a backend `LeadChannel` (WhatsApp Business API, email or CRM) with server-side storage and validation
  - a lead dashboard and CSV export
  - a CMS for blog and location content
  - Hindi or Marathi content
