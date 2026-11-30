import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";

/**
 * AI answer engines can only cite pages their crawlers may read, so the search
 * and assistant bots are allowed explicitly (in addition to the "*" rule).
 * Preview deployments block everything so duplicate copies never get indexed.
 */
const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Google-Extended", // Gemini / AI Overviews
  "Bingbot", // Bing + Microsoft Copilot; ChatGPT search also relies on Bing
  "OAI-SearchBot", // ChatGPT search
  "ChatGPT-User", // ChatGPT browsing on a user's behalf
  "GPTBot", // OpenAI
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Applebot",
  "Applebot-Extended", // Apple Intelligence
  "DuckDuckBot",
];

export default function robots(): MetadataRoute.Robots {
  const isProduction = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true;
  if (!isProduction) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: [
      { userAgent: AI_AND_SEARCH_BOTS, allow: "/", disallow: ["/thank-you", "/go/", "/review"] },
      { userAgent: "*", allow: "/", disallow: ["/thank-you", "/go/", "/review"] },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
