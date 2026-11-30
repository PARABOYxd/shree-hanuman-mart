import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";

/**
 * Production allows crawling; preview/staging deployments block it so
 * duplicate copies of the site never get indexed.
 */
export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true;
  if (!isProduction) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/thank-you"] },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
