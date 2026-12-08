import Image from "next/image";
import Link from "next/link";
import type { ImageRef } from "@/types/catalog";
import { Container } from "@/components/shared/Container";
import { cx } from "@/lib/utils/cx";

export type Feature = {
  id: string;
  title: string;
  body: string;
  points: string[];
  image: ImageRef;
  link: { label: string; href: string };
};

/** Alternating image/text rows for the main clearance categories. */
export function FeatureSplit({ features, title }: { features: Feature[]; title?: string }) {
  return (
    <section className="bg-white py-16 sm:py-22" aria-label={title ?? "Clearance services"}>
      <Container className="space-y-18 sm:space-y-24">
        {features.map((f, i) => (
          <article key={f.id} id={f.id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <Image
              src={f.image.src}
              alt={f.image.alt}
              width={f.image.width}
              height={f.image.height}
              sizes="(min-width: 1024px) 560px, 100vw"
              className={cx("aspect-[3/2] w-full rounded-sm bg-paper-deep object-cover", i % 2 === 1 && "lg:order-2")}
            />
            <div>
              <h2 className="text-[1.65rem] font-bold leading-tight text-ink sm:text-[2.1rem]">{f.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">{f.body}</p>
              <ul className="mt-6 grid gap-x-6 gap-y-2.5 text-[0.97rem] text-ink-soft sm:grid-cols-2">
                {f.points.map((p) => (
                  <li key={p} className="border-l-2 border-accent pl-3">
                    {p}
                  </li>
                ))}
              </ul>
              <Link href={f.link.href} className="mt-7 inline-block font-semibold text-accent-strong underline-offset-4 hover:underline">
                {f.link.label}
              </Link>
            </div>
          </article>
        ))}
      </Container>
    </section>
  );
}
