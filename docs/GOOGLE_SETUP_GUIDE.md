# Google aur listings — step by step (owner ke liye)

Ye kaam aapko khud karna hai, kyunki har jagah login aur OTP aapke phone/email pe aata hai.
Har step ke baad jo link ya code mile, WhatsApp/chat pe bhej dein — code wala hissa hum kar denge.

**Har jagah bilkul yahi details daalein (ek letter bhi alag nahi):**

```
Naam:     Shree Hanuman Mart
Address:  Shop No. 1, Mogal Lane, Opp. United Industrial Estate, Mahim (West), Mumbai 400016
Phone:    +91 98218 16308
Website:  https://www.shreehanumanmart.com
Timing:   Mon–Sat 9:00 AM – 8:00 PM, Sunday 9:00 AM – 6:00 PM
Since:    1998
```

Short description (copy-paste):

> Shree Hanuman Mart buys bulk scrap, clears godowns, offices, shops and homes, and dismantles hotel, office and bungalow interiors in Mumbai. Shop in Mahim (West) since 1998. Free pickup on order, digital weighing, payment on the spot. Quote on WhatsApp: +91 98218 16308.

---

## Step 1 — Google Search Console (sabse zaroori, 15 min)

Isse Google ko pata chalta hai ki site hai, aur aapko dikhta hai kaunse page index hue aur kaunse backlinks mile.

1. https://search.google.com/search-console kholo, us Gmail se login karo jisse business chalate ho.
2. **Add property** → **URL prefix** chuno → `https://www.shreehanumanmart.com` daalo.
3. Verification mein **HTML tag** chuno. Wahan ek line milegi jaise:
   `<meta name="google-site-verification" content="AbC123xyz..." />`
   Sirf `content="..."` ke andar wala code copy karo.
4. Vercel mein: Project → **Settings → Environment Variables** → naya variable:
   - Name: `NEXT_PUBLIC_GSC_VERIFICATION`
   - Value: wo code (`AbC123xyz...`)
   - Environment: **Production**
   Phir **Deployments → latest → Redeploy**.
5. Redeploy ke baad Search Console mein **Verify** dabao.
6. Left menu → **Sitemaps** → `sitemap.xml` likho → **Submit**.
7. Upar search bar (**URL Inspection**) mein ek-ek URL daalo → **Request indexing**. Roz ka limit ~10 hai, isliye pehle din ye:
   - `https://www.shreehanumanmart.com/`
   - `https://www.shreehanumanmart.com/scrap-rates`
   - `https://www.shreehanumanmart.com/dismantling`
   - `https://www.shreehanumanmart.com/bulk-scrap`
   - `https://www.shreehanumanmart.com/services/office-scrap-clearance`
   - `https://www.shreehanumanmart.com/services/redevelopment-clearance`
   - `https://www.shreehanumanmart.com/service-areas/mumbai/mahim`
   - `https://www.shreehanumanmart.com/service-areas/mumbai/dadar`
   - `https://www.shreehanumanmart.com/hi`
   - `https://www.shreehanumanmart.com/scrap-rates/copper-scrap`

   Agle din: `/scrap-rates/iron-scrap`, `/materials/old-machinery`, `/services/old-window-removal`, `/service-areas/mumbai/lower-parel`, `/blog/scrap-rate-today-mumbai`, aur naye 7 blog posts.
8. 2–4 hafte baad dekhna: **Pages** (kitne index hue) aur **Links** (kaunse backlinks Google ne gine).

## Step 2 — Bing Webmaster Tools (5 min)

ChatGPT search aur Copilot Bing ka data use karte hain.

1. https://www.bing.com/webmasters → Microsoft/Google account se login.
2. **Import from Google Search Console** chuno — sab apne aap aa jayega (Step 1 pehle karna).
3. **Sitemaps** mein `https://www.shreehanumanmart.com/sitemap.xml` submit karo.
4. Saath mein **Bing Places for Business** pe listing bhi bana lo (Google profile import ho jaata hai).

## Step 3 — Google Business Profile (har hafte 15 min)

1. https://business.google.com → apna profile kholo.
2. Check karo: naam, address, phone, timing, website upar wali details se bilkul match karein.
3. **Category:** primary `Scrap metal dealer`. Additional (jo list mein dikhe): `Recycling center`, `Junk dealer`, `Waste management service`.
4. **Services** mein ye add karo: Bulk scrap buying, Office scrap clearance, Office / hotel dismantling, Godown & warehouse clearance, Redevelopment building clearance, Old window & grill removal, Old machinery buying, Raddi (paper) buying, Old AC & battery buying.
5. **Service area:** Mumbai, Thane, Navi Mumbai, Bhiwandi.
6. **Photos:** dukaan ka board, andar ka godown, vehicle, kaam ki photos — har hafte 2–3 nayi.
7. **Posts (har hafte 1–2):** koi clearance/dismantling job ki photo + 2 line, ya "aaj ka rate dekhein" + website link `https://www.shreehanumanmart.com/scrap-rates`. Competitors yahi karte hain aur unke posts Google mein alag page ban ke aate hain.
8. **Reviews:** har khush customer ko ye link bhejo: `https://g.page/r/CRWjl958zi7OEAI/review`. Har review ka reply do (naam + kaam ka zikr, jaise "Dadar office clearance ke liye dhanyavaad").
9. **Q&A:** khud 4–5 sawaal-jawab daalo (pickup free hai? kaunse area? payment kaise?).

## Step 4 — Justdial fix (sabse urgent listing)

1. Justdial pe `Hanuman Metal Paper Mart` / `Shree Hanuman Mart` listing kholo → **Claim / Edit** (OTP +91 98218 16308 pe).
2. "Closed Down" status hatao → **Open**.
3. Naam, address, timing, website upar wali details se match karo.

## Step 5 — Nayi listings (har ek 10 min)

Har jagah upar wali exact details + description + 5–8 photos. Listing ka URL bhej dena.

| Site | Kyun | Link |
|---|---|---|
| scraprates.in | "Scrap rate Mumbai" searches pe sabse upar, dealers list karta hai | https://scraprates.in |
| Recycleinme | Scrap industry directory | https://www.recycleinme.com |
| ScrapMonster | Scrap yards ki directory | https://www.scrapmonster.com |
| Indian Yellow Pages | Mumbai industrial scrap category | https://www.indianyellowpages.com |
| Apple Business Connect | iPhone Maps pe dikhne ke liye | https://businessconnect.apple.com |
| TradeIndia / ExportersIndia | Already bana hai — bas URL bhejo | — |

## Step 6 — Hume ye bhejo

- [ ] Search Console verification ho gaya (screenshot)
- [ ] TradeIndia profile URL
- [ ] ExportersIndia / ExportIndia profile URL
- [ ] scraprates.in, Recycleinme, ScrapMonster, Indian Yellow Pages, Bing Places listing URLs (jo-jo bane)
- [ ] Justdial ka naya URL (agar badla)

Ye sab site ke footer aur schema (`sameAs`) mein jod diye jayenge, taaki Google samjhe ki ye saari listings ek hi business ki hain.

---

## Agar Claude in Chrome use karo

Chrome extension connect karke ye prompt paste karo — login, OTP aur final Submit aap khud karna:

> Mere business "Shree Hanuman Mart" ke liye docs/GOOGLE_SETUP_GUIDE.md ke steps follow karo. Main jis site pe logged in hoon, wahan form khol ke upar di gayi exact details (naam, address, phone, website, timing, description) bharo. Har form submit karne se pehle mujhse confirm karo. Login, OTP ya payment wala koi step aaye to ruk jao aur mujhe batao. Har listing ka final URL ek list mein mujhe do.
