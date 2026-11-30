"use client";

import { siteConfig } from "@/config/site";

/** Last-resort boundary when the root layout itself fails. Must render its own <html>. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en-IN">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#f6f4ee", color: "#1b1f1c", margin: 0 }}>
        <main style={{ maxWidth: 640, margin: "0 auto", padding: "64px 20px" }}>
          <h1 style={{ fontSize: 32, lineHeight: 1.2 }}>Something went wrong</h1>
          <p style={{ fontSize: 18, lineHeight: 1.6 }}>
            Please try again, or call {siteConfig.name} on{" "}
            <a href={`tel:${siteConfig.contact.phone}`} style={{ color: "#17643c", fontWeight: 600 }}>
              {siteConfig.contact.phoneDisplay}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={reset}
            style={{ marginTop: 24, minHeight: 48, padding: "0 20px", background: "#17362a", color: "#f6f4ee", border: 0, borderRadius: 2, fontWeight: 600 }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
