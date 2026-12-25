import type { Partner } from "@/types/partner";

/**
 * Real business partners shown on /our-network.
 *
 * Rules (owner, 2026-12-25):
 * - Only real, current relationships. Ask the partner before listing them.
 * - "association" only for a body we are actually a member of. We hold no
 *   association membership today, so add none until one is real.
 * - No GSTIN, no prices and no claims we cannot back up.
 * - website is optional: offline partners are listed without a link.
 *
 * The page goes live by itself once there are at least MIN_PARTNERS entries
 * (see src/lib/partners.ts). Until then it 404s and is not linked anywhere.
 *
 * Example entry:
 * {
 *   name: "Example Metal Traders",
 *   type: "supplier",
 *   description: "Copper and brass recycler in Dharavi. Buys our sorted non-ferrous lots every week.",
 *   website: "https://www.example.com",
 *   location: "Dharavi, Mumbai",
 * },
 */
export const partners: Partner[] = [];
