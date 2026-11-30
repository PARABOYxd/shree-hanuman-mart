// Generates print-ready QR codes for the shop board, pamphlets and visiting cards.
// Usage: npm run qr   (output in marketing/qr/)
// Each QR points at a short /go/{slug} link on the site, so the printed code never
// needs to change even if the destination does (see src/config/links.ts).
import QRCode from "qrcode";
import { mkdir, writeFile } from "node:fs/promises";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.shreehanumanmart.com").replace(/\/+$/, "");
const OUT = new URL("../marketing/qr/", import.meta.url);

const codes = [
  { file: "shop-board", path: "/go/board", use: "Shop board — opens WhatsApp (message says: shop board)" },
  { file: "pamphlet", path: "/go/pamphlet", use: "Pamphlets / flyers — opens WhatsApp (message says: pamphlet)" },
  { file: "visiting-card", path: "/go/card", use: "Visiting card — opens WhatsApp (message says: visiting card)" },
  { file: "website", path: "/go/site", use: "Website (tracked as print visit in analytics)" },
  { file: "google-review", path: "/review", use: "Ask customers for a Google review" },
];

const opts = { errorCorrectionLevel: "H", margin: 2, color: { dark: "#17362a", light: "#ffffff" } };

await mkdir(OUT, { recursive: true });
const lines = ["# QR codes for print", "", "| File | Link | Use |", "|---|---|---|"];
for (const c of codes) {
  const url = SITE + c.path;
  await writeFile(new URL(`${c.file}.svg`, OUT), await QRCode.toString(url, { ...opts, type: "svg" }));
  await writeFile(new URL(`${c.file}.png`, OUT), await QRCode.toBuffer(url, { ...opts, type: "png", width: 1200 }));
  lines.push(`| ${c.file}.svg / .png | ${url} | ${c.use} |`);
  console.log(`${c.file}: ${url}`);
}
lines.push(
  "",
  "Print tips: use the SVG for big prints (board, banner) and the PNG for WhatsApp/social.",
  "Keep at least 2.5 cm × 2.5 cm on visiting cards and 15 cm+ on the shop board, with a white border around it.",
  "Test-scan every print before ordering in bulk.",
);
await writeFile(new URL("README.md", OUT), lines.join("\n") + "\n");
