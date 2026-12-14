import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Material, Service } from "@/types/catalog";
import { serviceHref } from "@/lib/catalog";
import { Container } from "@/components/shared/Container";

/** Internal links to related services and materials. */
export function RelatedLinks({ services, materials }: { services: Service[]; materials: Material[] }) {
  if (services.length === 0 && materials.length === 0) return null;
  return (
    <section className="border-t border-rule py-14 sm:py-18" aria-labelledby="related-title">
      <Container>
        <h2 id="related-title" className="text-2xl font-bold text-ink sm:text-3xl">
          Related
        </h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          {services.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-forest">Services</h3>
              <ul className="mt-3 border-b border-rule">
                {services.map((s) => (
                  <li key={s.slug} className="border-t border-rule">
                    <Link href={serviceHref(s)} prefetch={false} className="group flex items-center justify-between gap-4 py-3.5">
                      <span className="font-semibold text-ink group-hover:text-accent-strong">{s.name}</span>
                      <ArrowRight className="size-4 text-forest" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {materials.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-forest">Materials</h3>
              <ul className="mt-3 border-b border-rule">
                {materials.map((m) => (
                  <li key={m.slug} className="border-t border-rule">
                    <Link href={`/materials/${m.slug}`} prefetch={false} className="group flex items-center justify-between gap-4 py-3.5">
                      <span className="font-semibold text-ink group-hover:text-accent-strong">{m.name}</span>
                      <ArrowRight className="size-4 text-forest" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
