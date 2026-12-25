import { partners as allPartners } from "@/data/partners";
import type { Partner, PartnerType } from "@/types/partner";

/**
 * Publishing gate for /our-network, like the pSEO gates: a page with one or
 * two names is thin, so it stays unpublished (404, no sitemap entry, no
 * internal links) until there are enough real partners.
 */
export const MIN_PARTNERS = 3;
export const NETWORK_PATH = "/our-network";

export const partnerTypeLabels: Record<PartnerType, { label: string; heading: string }> = {
  client: { label: "Client", heading: "Clients" },
  supplier: { label: "Supplier", heading: "Recyclers & buyers we supply" },
  transporter: { label: "Transporter", heading: "Transport & logistics" },
  association: { label: "Association", heading: "Trade associations" },
};

const TYPE_ORDER: PartnerType[] = ["client", "supplier", "transporter", "association"];

export function getPublishedPartners(data: Partner[] = allPartners): Partner[] {
  return data.length >= MIN_PARTNERS ? data : [];
}

export function isNetworkPublished(data: Partner[] = allPartners): boolean {
  return getPublishedPartners(data).length > 0;
}

/** Partners grouped by relationship type, in a fixed order, empty groups dropped. */
export function partnersByType(data: Partner[] = allPartners): [PartnerType, Partner[]][] {
  const published = getPublishedPartners(data);
  return TYPE_ORDER.map((t) => [t, published.filter((p) => p.type === t)] as [PartnerType, Partner[]]).filter(
    ([, list]) => list.length > 0,
  );
}
