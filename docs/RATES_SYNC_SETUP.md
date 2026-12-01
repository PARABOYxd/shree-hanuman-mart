# Daily Auto-Range Scrap Rates Setup (Google Sheet → Website)

Aap bina code khole apne phone se **Google Sheet mein sirf 1 number (`top_rate`)** badal kar website par daily approx range (`₹500–₹700 / kg`) dikha sakte hain.

## Kaise Kaam Karta Hai
- Agar aap Copper ke liye `top_rate = 700` likhenge aur `min_ratio = 0.72` rakhenge, to website automatically range calculate karegi: **`₹500 – ₹700 / kg`**.
- Isse har area aur quality (clean bulk vs mixed lot) ke hisaab se safe range dikhti hai, aur customer bargaining dispute nahi hota.
- Agar aap kisi item ko exact fixed range dena chahte hain to `min_rate` aur `max_rate` columns fill kar sakte hain.
- Agar kisi row ka `top_rate` khali chhod dein, to wo row skip ho jati hai.

## 3-Step Setup
1. **Google Sheet banayein:** `scripts/rates-template.csv` ko Google Sheets mein import karein aur apne real `top_rate` numbers daalein.
2. **CSV Link Publish karein:** Google Sheets mein `File → Share → Publish to web` → `Comma-separated values (.csv)` select karke URL copy karein.
3. **Auto Sync Enable karein:**
   - GitHub repo `Settings → Secrets and variables → Actions` mein `RATES_SHEET_CSV_URL` naam ka secret add karein aur copied URL paste karein.
   - Har subah 9:00 AM IST par `.github/workflows/sync-rates.yml` automatically `src/data/rates.ts` update karke Vercel deploy trigger kar dega.
   - Local testing ke liye: `node scripts/sync-rates.mjs --file scripts/rates-template.csv`.
