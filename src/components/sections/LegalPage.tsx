import { siteConfig } from "@/config/site";
import { formatPostDate } from "@/lib/blog";
import { PageHero } from "./PageHero";
import { Container } from "@/components/shared/Container";

export function LegalPage({ title, path, children }: { title: string; path: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero
        title={title}
        intro={`Last updated ${formatPostDate(siteConfig.legalLastUpdated)}.`}
        crumbs={[{ name: title, path }]}
        showCtas={false}
      />
      <Container className="max-w-4xl py-12 sm:py-16">
        <div className="prose-vm max-w-[72ch]">{children}</div>
      </Container>
    </>
  );
}
