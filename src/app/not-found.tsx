import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedServices, serviceHref } from "@/lib/catalog";
import { Container } from "@/components/shared/Container";
import { ButtonLink } from "@/components/shared/Button";
import { WhatsAppButton } from "@/components/shared/ContactButtons";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const services = getPublishedServices().slice(0, 6);
  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-accent-strong">Error 404</p>
        <h1 className="mt-3 text-[2rem] font-extrabold leading-tight text-ink sm:text-5xl">This page could not be found</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">
          The link may be out of date, or the page may have moved. If you were looking to sell scrap or book a clearance, these
          are good places to start.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" variant="secondary">
            Go to the homepage
          </ButtonLink>
          <ButtonLink href="/bulk-scrap#quote" variant="primary">
            Get a bulk scrap quote
          </ButtonLink>
          <WhatsAppButton placement="404" variant="outline" />
        </div>
        <h2 className="mt-14 font-display text-lg font-bold text-ink">Popular services</h2>
        <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={serviceHref(s)} className="text-accent-strong hover:underline">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
