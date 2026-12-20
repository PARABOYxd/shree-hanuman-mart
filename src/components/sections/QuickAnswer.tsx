import { addressLine, hoursLines, siteConfig, yearsInBusiness } from "@/config/site";
import { formatPostDate } from "@/lib/blog";
import { getLastUpdated } from "@/lib/updated";
import { Container } from "@/components/shared/Container";

/**
 * Answer-first block for AI answer engines and skimmers: the question people
 * ask, a self-contained 40–60 word answer, and the business facts that never
 * change between pages (name, since, address, phone, pickup). Consistent facts
 * across many pages are what lets AI systems trust and cite them.
 */
export function QuickAnswer({ question, answer, id = "quick-answer" }: { question: string; answer: string; id?: string }) {
  const { name, shopName, foundedYear, contact } = siteConfig;
  const lastUpdated = getLastUpdated();
  const facts: [string, string][] = [
    ["Business", shopName ? `${name} (${shopName})` : name],
    ...(foundedYear ? ([["Since", `${foundedYear} · ${yearsInBusiness()}+ years`]] as [string, string][]) : []),
    ...(addressLine() ? ([["Shop", addressLine()!]] as [string, string][]) : []),
    ...(hoursLines().length ? ([["Open", hoursLines().join(" · ")]] as [string, string][]) : []),
    ["Call / WhatsApp", contact.phoneDisplay],
    ["Pickup", siteConfig.pickupPromises.join(" · ")],
  ];

  return (
    <section aria-labelledby={id} className="border-b border-rule bg-white">
      <Container className="grid gap-8 py-10 sm:py-12 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        <div>
          <h2 id={id} className="text-xl font-bold leading-snug text-ink sm:text-2xl">
            {question}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-ink-soft">{answer}</p>
          <p className="mt-3 text-sm text-muted">
            Updated <time dateTime={lastUpdated}>{formatPostDate(lastUpdated)}</time>
          </p>
        </div>
        <dl className="grid content-start gap-x-6 gap-y-2.5 border-l-4 border-forest pl-5 text-[0.95rem] sm:grid-cols-[auto_1fr]">
          {facts.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="font-semibold text-ink">{k}</dt>
              <dd className="text-ink-soft">{v}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
