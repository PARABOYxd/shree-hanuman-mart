import { buildLlmsTxt } from "@/lib/seo/llms";

// Generated at build time from the same data as the pages.
export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
