import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — bulk scrap buying and complete clearance`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social share image, generated at build time. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#17362a",
          color: "#f6f4ee",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 84, height: 84, background: "#0f261d", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <svg width="84" height="84" viewBox="0 0 40 40">
              <path d="M10 9h5v8.5h10V9h5v21h-5v-8h-10v8h-5V9Z" fill="#f6f4ee" />
              <rect x="9" y="32" width="22" height="2.4" fill="#e0a526" />
            </svg>
          </div>
          <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: 4, textTransform: "uppercase" }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.05, maxWidth: 980 }}>Bulk scrap buying &amp; complete clearance</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "rgba(246,244,238,0.75)" }}>
            Factories · Warehouses · Godowns · Offices · Shops · Homes
          </div>
        </div>
        <div style={{ height: 8, width: 220, background: "#e0a526" }} />
      </div>
    ),
    size,
  );
}
