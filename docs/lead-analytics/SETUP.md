# Lead & Analytics Setup (owner guide)

Teen free tools milkar poora picture dete hain:

| Tool | Kya batata hai | Kitna time |
| --- | --- | --- |
| **Google Sheet** (Leads + Clicks) | Har form lead (naam, item, area), har Call / WhatsApp / Get-a-quote click, aur kis source se aaya (Google, Instagram, ChatGPT, QR…) | ~10 min |
| **Google Analytics 4** | Kitne log aaye, kaunse page, kaunse keyword/city se | ~5 min |
| **Microsoft Clarity** | Heatmap + screen recording — log page pe kya karte hain, kahan atakte hain | ~5 min |

Sab optional hai — jo ID daaloge wahi chalega. Kuch nahi daala to site normal chalti rahegi.

---

## 1. Google Sheet (sabse zaroori)

1. [sheets.new](https://sheets.new) kholo → naam rakho **"Shree Hanuman Mart — Leads"**.
2. Menu **Extensions → Apps Script**.
3. Jo code dikh raha hai sab delete karo. Is repo ki file `docs/lead-analytics/apps-script.gs` poori copy karke paste karo. **Save** (Ctrl+S).
4. (Optional) Har nayi lead pe email chahiye? File ke top pe `var NOTIFY_EMAIL = "";` mein apna Gmail daal do, save karo.
5. Upar function dropdown mein **`setup`** chuno → **Run**.
   - Permission maangega → apna account chuno → "Advanced" → "Go to … (unsafe)" → **Allow**. (Ye aapka khud ka script hai, safe hai.)
   - Sheet mein 3 tab ban jayenge: **Summary, Leads, Clicks**.
6. **Deploy → New deployment** → gear icon → **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
   - **Deploy** → jo **Web app URL** mile (`https://script.google.com/macros/s/…/exec`) copy karo.
7. Test: wo URL browser mein kholo → "Shree Hanuman Mart lead log is running." dikhna chahiye.

> Script mein kabhi badlav kiya to: **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. URL same rahega.

## 2. Google Analytics 4

1. [analytics.google.com](https://analytics.google.com) → Start measuring → Account "Shree Hanuman Mart" → Property (timezone India, currency INR).
2. Platform: **Web** → URL `https://www.shreehanumanmart.com` → stream bana do.
3. **Measurement ID** (`G-XXXXXXXXXX`) copy karo.
4. 1–2 din baad: Admin → **Events** mein `phone_click`, `whatsapp_click`, `enquiry_form_success` ko **Mark as key event** kar do.
5. Admin → Product links → **Search Console** link kar do (keywords dikhenge).

## 3. Microsoft Clarity

1. [clarity.microsoft.com](https://clarity.microsoft.com) → Google se login → **New project** → site URL daalo.
2. Settings → Overview → **Project ID** (chhota code, jaise `abc123xyz`) copy karo.
3. Settings → **Masking → Strict** chuno (customer ka typed data recording mein nahi dikhega).

## 4. Vercel mein IDs daalo

Vercel → project → **Settings → Environment Variables** → teeno add karo (Environment: Production + Preview):

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_LEADS_WEBHOOK_URL` | Step 1 ka `/exec` URL |
| `NEXT_PUBLIC_GA_ID` | `G-XXXXXXXXXX` |
| `NEXT_PUBLIC_CLARITY_ID` | Clarity Project ID |

Phir **Deployments → latest → ⋯ → Redeploy**. (Ye values build ke time lagti hain, isliye redeploy zaroori hai.)

**Check:** site kholo (phone pe), Call / WhatsApp button dabao → 5–10 sec mein Sheet ke **Clicks** tab mein row aani chahiye.

---

## Roz ka kaam (2 min)

- **Leads** tab: har lead ka **Status** update karo — New → Called → Quoted → Won / Lost. Won pe **Final amount ₹** bharo.
- **Summary** tab khud calculate karta hai: is mahine leads, won, revenue, win rate, clicks; source / area / item / page ke hisab se tables.
- WhatsApp Business mein bhi labels bana lo: **New, Quoted, Done, Lost** — message aur Sheet dono mein same reference (`SHM-…`) hota hai.

## Source kaise pata chalta hai

Visitor ka **pehla** source save hota hai: link mein `utm_source` ho to wo (jaise QR → `print`), warna referrer se — `google`, `bing`, `chatgpt`, `perplexity`, `gemini`, `instagram`, `facebook`, `youtube`, `whatsapp`, `justdial`, `indiamart`, ya `direct`.

Instagram bio / WhatsApp status pe link daalo to aise daalo taaki alag dikhe:
`https://www.shreehanumanmart.com/?utm_source=instagram&utm_medium=bio`

## Ek dashboard mein sab (optional)

[lookerstudio.google.com](https://lookerstudio.google.com) → Blank report → data add karo: **Google Sheets** (Leads, Clicks), **Google Analytics**, **Search Console**. Mahine mein ek baar dekhne ke liye kaafi hai.

## Privacy

- Clicks mein koi personal data nahi jaata. Lead mein wahi jaata hai jo customer ne form mein likha (wahi WhatsApp pe bhi jaata hai).
- GA4 aur Clarity sirf cookie "Accept" ke baad chalte hain. Privacy policy page ye sab khud dikha deta hai jab IDs set hon.
- Sheet kisi se share mat karo; Apps Script URL public nahi karna (koi bhi usme fake row bhej sakta hai — dikhe to delete kar do).

## Update (Dec 2026): Job type, Job size, When

Clearance form ab 3 nayi cheezein bhejta hai: Job type, Job size, When. Ye Leads tab mein **Notes ke baad** (column T, U, V) aati hain, purane columns nahi hilte.

1. Naya `apps-script.gs` poora copy karke Apps Script mein paste karo (purana hata ke).
2. **`setup`** ek baar Run karo — ye header T/U/V mein daal dega.
3. **Deploy → Manage deployments → Edit → Version: New version → Deploy.** URL same rahega.

Jab tak ye nahi karte, leads purane jaise hi aate rahenge — bas naye 3 column khaali rahenge.

---

## Update 2 (Follow-up Tab + Area/Item Revenue Tracker)

`apps-script.gs` mein ab do naye kaam ke features add kiye gaye hain:

1. **`Follow-up` tab:** Har wo lead jiska `Status` abhi `New`, `Called`, ya `Quoted` hai, apne aap yahan dikhega — saath mein `Pending Age` (`Today` / `DUE (24h+)` / `OVERDUE (48h+)`) aur **1-click `Open WhatsApp`** link (tap karte hi follow-up message typed khulega).
2. **`Summary` tab upgrade:** Ab `PROFIT BY AREA` aur `PROFIT BY ITEM` mein **Leads + Revenue ₹** dono dikhte hain, plus `Open follow-ups` count.
3. **Optional Daily Email Follow-up Digest:** Agar `NOTIFY_EMAIL` mein apna Gmail daal dein aur Apps Script mein **Triggers (clock icon) → Add Trigger → `sendDailyFollowupDigest` → Time-driven → Day timer → 9am–10am** set kar dein, toh har subah 24+ ghante pending leads ka email + 1-click WhatsApp link aa jayega.

Purani Sheet update karne ke liye upar wale 3 steps repeat karein (naya `apps-script.gs` paste → `setup` ek baar Run → **Deploy → Manage deployments → Edit → New version → Deploy**).
