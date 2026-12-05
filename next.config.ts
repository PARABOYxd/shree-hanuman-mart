import type { NextConfig } from "next";

/**
 * The site is a fully static marketing site (no backend, no database).
 *
 * Cache Components is intentionally NOT enabled: with it, dynamic routes cannot
 * use `dynamicParams = false` and `generateStaticParams` may not return an
 * empty list. Programmatic SEO routes legitimately have zero published entries
 * until the owner verifies service areas, so classic static generation fits
 * this project better.
 */

const isDev = process.env.NODE_ENV !== "production";

/**
 * Content Security Policy for a statically generated site. Nonces require
 * per-request rendering, so inline scripts (Next.js bootstrap, JSON-LD) are
 * allowed with 'unsafe-inline'; everything else is restricted to known hosts.
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com https://www.clarity.ms https://*.clarity.ms`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.googletagmanager.com https://*.google-analytics.com https://*.clarity.ms https://c.bing.com",
  "font-src 'self'",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://script.google.com https://script.googleusercontent.com https://*.clarity.ms https://c.bing.com",
  "frame-src https://www.google.com https://maps.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // Most visitors arrive once from search; inlining Tailwind's small CSS saves a
    // render-blocking request on their first (and usually only) page view.
    inlineCss: true,
  },
  reactStrictMode: true,
  images: {
    // Photos are pre-sized by scripts/image-sizes.mjs and served as static files,
    // avoiding the first-view delay of on-demand optimisation.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/materials-we-buy", destination: "/materials", permanent: true },
    ];
  },
};

export default nextConfig;
