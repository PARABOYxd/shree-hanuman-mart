import { siteConfig } from "@/config/site";
import { getPublishedPosts } from "@/lib/blog";
import { getPublishedRates } from "@/lib/rates";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Latest date on which any public content actually changed: the manual content
 * date, published rates, or a published article. Never uses the build clock, so
 * a date only moves when data moves, then on the next build or deploy.
 */
export function getLastUpdated(now: Date = new Date()): string {
  const dates = [siteConfig.contentUpdated];

  const rates = getPublishedRates(undefined, now);
  if (rates) dates.push(rates.updatedAt);

  for (const post of getPublishedPosts()) {
    dates.push(post.updatedAt ?? post.publishedAt);
  }

  const valid = dates.filter((date) => ISO_DATE.test(date)).sort();
  return valid[valid.length - 1] ?? siteConfig.contentUpdated;
}
