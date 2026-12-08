import Image from "next/image";
import Link from "next/link";
import { getPublishedMaterials } from "@/lib/catalog";
import type { Material } from "@/types/catalog";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cx } from "@/lib/utils/cx";

export function MaterialTile({ material, href }: { material: Material; href?: string }) {
  return (
    <li>
      <Link href={href ?? `/materials/${material.slug}`} className="group block">
        <Image
          src={material.image.src}
          alt={material.image.alt}
          width={material.image.width}
          height={material.image.height}
          sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw"
          className="aspect-[3/2] w-full rounded-sm bg-paper-deep object-cover transition-opacity group-hover:opacity-90"
        />
        <span className="mt-3 block font-display text-[1.05rem] font-bold text-ink group-hover:text-accent-strong">
          {material.name}
        </span>
        <span className="mt-1 block text-sm leading-relaxed text-muted">{material.summary}</span>
      </Link>
    </li>
  );
}

export function MaterialsSection({
  title = "Materials we buy",
  intro = "Grade, condition and quantity decide the value of scrap, so every lot is quoted individually. Pick a material to see what we look for.",
  limit,
  className,
  materials,
  hrefFor,
}: {
  title?: string;
  intro?: string;
  limit?: number;
  className?: string;
  materials?: Material[];
  /** Override tile links, e.g. to local city × material pages. */
  hrefFor?: (m: Material) => string;
}) {
  const list = (materials ?? getPublishedMaterials()).slice(0, limit);
  return (
    <section className={cx("py-16 sm:py-22", className)} aria-labelledby="materials-title">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading id="materials-title" title={title} intro={intro} />
          {limit && (
            <Link href="/materials" className="shrink-0 font-semibold text-accent-strong hover:underline">
              All materials
            </Link>
          )}
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {list.map((m) => (
            <MaterialTile key={m.slug} material={m} href={hrefFor?.(m)} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
