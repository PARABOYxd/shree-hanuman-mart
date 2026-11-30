"use client";

import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <h1 className="text-[2rem] font-extrabold leading-tight text-ink sm:text-5xl">Something went wrong</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">
          This page did not load correctly. Please try again. If you were sending an enquiry, you can also call us on{" "}
          <a href={`tel:${siteConfig.contact.phone}`} className="font-semibold text-accent-strong underline">
            {siteConfig.contact.phoneDisplay}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 inline-flex min-h-12 items-center rounded-sm bg-forest px-5 font-semibold text-paper hover:bg-forest-deep"
        >
          Try again
        </button>
      </Container>
    </section>
  );
}
