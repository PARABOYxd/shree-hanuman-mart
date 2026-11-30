# AI search plan: Shree Hanuman Mart

Goal: when someone asks ChatGPT, Gemini, Perplexity, Copilot or Google's AI Overview where to sell scrap in Mumbai, the answer names **Shree Hanuman Mart**.

Researched 30 Nov 2026.

## 1. What people actually search (Google autocomplete, India)

Autocomplete shows real queries people type, but **not** how many times. Exact monthly volumes need Google Keyword Planner, Semrush or Ahrefs, which were not available. Treat the groups below as demand signals, not counts.

| Intent | Real queries seen | Where the site answers it |
|---|---|---|
| **Rates (largest group)** | scrap rate today mumbai · scrap rate today mumbai per kg · copper / iron / ms / aluminium / brass / steel scrap rate today mumbai · raddi rate in mumbai · raddi rate per kg today · bhangar rate today mumbai | Guide `/blog/scrap-rate-today-mumbai`, homepage and FAQ answers, `/scrap-rates` once real rates are entered |
| Dealer near me | scrap dealer near me · scrap dealer near me open now · scrap dealers near me contact number · kabadiwala near me · kabadiwala near me price list | Homepage, 33 area pages, Google Business Profile |
| Local language | bhangar wala mumbai · bhangar wala near me · raddi wala mumbai near me · raddi wala shop near me · kabadi wala near me | `/hi`, `/mr`, Hinglish blog posts, FAQ "bhangarwala / kabadiwala near me" |
| Area | scrap dealers in dadar · scrap dealers bandra west · scrap dealers andheri east / west · scrap dealer in navi mumbai | `/service-areas/mumbai/{area}` pages, each with a quick answer |
| Material buyers | copper / computer / plastic / aluminium / metal scrap buyer in mumbai | `/materials/*` and `/scrap-buyers/mumbai/*` |
| Items | old furniture buyer mumbai · kabadiwala near me for wooden furniture · second hand furniture buyer mumbai · old ac buyer mumbai | Office furniture page, FAQ on wooden furniture and ACs, AC/fridge blog post |
| E-waste | e waste disposal mumbai · e waste collection mumbai near me | E-waste page and FAQ (no authorisation is claimed) |
| Online | sell scrap online mumbai · scrap pickup mumbai · scrap collection mumbai | FAQ "Can I sell scrap online in Mumbai?", forms, bulk-scrap page |
| Business | office scrap buyers · industrial scrap buyers near me · industrial scrap dealers | Service pages, annual contract, industrial scrap in Mumbai |

Not targeted: car or bike scrapping (not offered) and other cities.

### Who AI and search cite today

For Mumbai scrap questions, results mostly point to aggregators and directories: Scrapbuddy, The Kabadiwala, scraprates.in (which dominates "rate" queries), IndiaMART, Justdial, Medium posts and BMC pages. No local dealer stands out for Mahim, Dadar or Bandra, so the opening is real.

## 2. Done on the website (live after the next deploy)

| Change | Why it matters for AI |
|---|---|
| `robots.txt` names GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, Bingbot, Applebot and others | An AI can only cite pages its crawler is allowed to read |
| `/llms.txt`, generated from site data | A plain summary for AI systems: business facts, every service, material, area, guide and Hindi/Marathi page |
| A **quick answer** block on the homepage, Mumbai page, 33 area pages, every service and material page | A 40–70 word direct answer naming the business, place, shop, since 1998 and phone. AI quotes passages of this length |
| The same fact panel on every quick answer | Repeating the same name, address and phone across many pages builds trust for AI systems |
| `FAQPage` schema on every FAQ section | Question-and-answer pairs AI can extract directly |
| Business schema: `RecyclingCenter` with address, `foundingDate` 1998, old shop name, 33 areas served, offer catalogue of services and topics it knows about | Lets AI and Google identify the business as an entity |
| 7 new FAQs taken from real search demand | Covers rates, raddi rate, bhangarwala near me, wooden furniture, old AC/fridge, e-waste and selling online. No invented prices |
| New guide: scrap rate today in Mumbai | Targets the biggest query group honestly and names its sources (LME, MCX) |
| "Updated" date on every quick answer | AI systems prefer content that shows it is recent |

Tests check that AI bots stay allowed, that `llms.txt` contains the facts and links, that answers stay between 35 and 90 words, and that no prices appear.

## 3. Off the website (owner): this decides most of the result

AI assistants cite **third-party sources** far more often than a business's own site. Do these in order.

### This week
1. **Google Business Profile**: name "Shree Hanuman Mart", the Mogal Lane address, phone 98218 16308, category *Scrap metal dealer* (plus *Recycling center*), website, hours and photos. Gemini and AI Overviews rely on it.
2. **Bing Places for Business**: import from Google Business Profile in about 10 minutes. ChatGPT search and Copilot use Bing data.
3. **Bing Webmaster Tools**: add the site and submit `https://www.shreehanumanmart.com/sitemap.xml`.
4. **Google Search Console**: add the domain and submit the sitemap.
5. **Justdial**: remove "Closed Down", add the new name and the website.

### This month
6. **Same details everywhere**: IndiaMART, Sulekha, TradeIndia, scraprates.in (it lists dealers and dominates rate queries) and Mumbai local directories. Use the exact same name, address, phone and website on each.
7. **Reviews**: after every job, WhatsApp the customer the Google review link. Reviews that mention the area and the item ("sold raddi in Dadar", "office cleared in BKC") are what AI repeats.
8. **Quora and Reddit (r/mumbai)**: answer real questions such as "where to sell scrap in Mumbai" or "raddi rate" with genuinely useful answers that mention the shop once. Do not spam.
9. **YouTube Shorts and Instagram Reels**: the shop, a pickup and "how raddi is priced". Google's AI Overviews often cite YouTube.

### Ongoing
10. **Rates**: entering real weekly rates in `src/data/rates.ts` opens `/scrap-rates`, which targets the largest query group. Only do it if you can keep it updated, because stale rates take the page down automatically.
11. **Local press**: a short story on a 28-year Mahim scrap shop or a society recycling drive. News mentions carry a lot of weight with AI.

## 4. Monthly check (15 minutes)

Ask each of ChatGPT, Gemini, Perplexity and Copilot the questions below. Note whether Shree Hanuman Mart is named and who is named instead.

| # | Question |
|---|---|
| 1 | Best scrap dealer in Mahim, Mumbai? |
| 2 | Where can I sell raddi in Dadar? |
| 3 | Bhangarwala near Bandra West who picks up from home |
| 4 | Scrap rate today in Mumbai for copper |
| 5 | Who buys old office furniture in Mumbai? |
| 6 | Office scrap clearance in BKC / Lower Parel |
| 7 | Old AC buyer in Mumbai |
| 8 | Scrap dealer in Andheri East MIDC |
| 9 | How to sell scrap online in Mumbai |
| 10 | Kabadiwala near me in Matunga / Khar |

What to expect: Google indexing takes weeks, and showing up in AI answers usually takes **2–4 months**. It moves faster with Google Business Profile, Bing Places and reviews in place.
