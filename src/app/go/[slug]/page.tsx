import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { goLinks, type GoSlug } from "@/config/links";

/** Short print links (QR codes): /go/board, /go/pamphlet, /go/card, /go/site, /go/review. */
export const dynamicParams = false;

export const metadata: Metadata = { robots: { index: false, follow: false } };

export function generateStaticParams() {
  return Object.keys(goLinks).map((slug) => ({ slug }));
}

export default async function GoPage({ params }: PageProps<"/go/[slug]">) {
  const { slug } = await params;
  const link = goLinks[slug as GoSlug];
  if (!link) notFound();
  redirect(link.target);
}
