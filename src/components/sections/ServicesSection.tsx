import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { serviceHref, servicesByGroup } from "@/lib/catalog";
import type { Service } from "@/types/catalog";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ServiceRow({ service, href }: { service: Service; href?: string }) {
  return (
    <li>
      <Link
        href={href ?? serviceHref(service)}
        className="group flex items-start justify-between gap-6 border-t border-rule py-5 transition-colors hover:bg-paper-deep/50"
      >
        <span>
          <span className="block font-display text-lg font-bold text-ink group-hover:text-accent-strong">{service.name}</span>
          <span className="mt-1 block text-[0.97rem] leading-relaxed text-muted">{service.summary}</span>
        </span>
        <ArrowRight
          className="mt-1 size-5 shrink-0 text-forest transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </li>
  );
}

export function ServicesSection({
  title = "What we do",
  intro = "Three kinds of work: buying scrap in bulk, clearing premises of everything that needs to go, and dismantling interiors with our own labour. Most enquiries involve more than one.",
  hrefFor,
}: {
  title?: string;
  intro?: string;
  /** Override links, e.g. to city-level service pages. */
  hrefFor?: (s: Service) => string;
}) {
  const groups = [
    { heading: "Scrap buying", items: servicesByGroup("buying") },
    { heading: "Clearance", items: servicesByGroup("clearance") },
    { heading: "Dismantling", items: servicesByGroup("dismantling") },
  ];
  return (
    <section className="py-16 sm:py-22" aria-labelledby="services-title">
      <Container>
        <SectionHeading id="services-title" title={title} intro={intro} />
        <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-12">
          {groups.map((g) => (
            <div key={g.heading}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-forest">{g.heading}</h3>
              <ul className="mt-4 border-b border-rule">
                {g.items.map((s) => (
                  <ServiceRow key={s.slug} service={s} href={hrefFor?.(s)} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
