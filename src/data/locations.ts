import type { City, Locality, LocalityTopic, LocationMaterial, LocationService } from "@/types/location";
import { mumbai, mumbaiMaterials, mumbaiServices } from "./areas/mumbai-city";
import { mumbaiCoreLocalities } from "./areas/mumbai-core";
import { mumbaiCoreTopics } from "./areas/mumbai-core-topics";
import { mumbaiExpansionLocalities } from "./areas/mumbai-expansion";
import { mumbaiLocalities } from "./areas/mumbai-localities";
import { bhiwandi, mmrLocalities, naviMumbai, thane } from "./areas/mmr-cities";

/**
 * PROGRAMMATIC SEO DATA — aggregated from src/data/areas/*.
 *
 * Pages are generated from these lists; no new React pages are needed.
 * A page is only built and indexed when it passes the publishing gates in
 * `src/lib/pseo.ts`:
 *
 *   City             published + serviceCoverageStatus "confirmed"
 *                    + ≥ 120 words of localContent + ≥ 1 covered area + ≥ 2 local FAQs
 *   Locality         city passes + coverageConfirmed + published + ≥ 100 words
 *                    + ≥ 2 named places + ≥ 1 FAQ + SEO title/description
 *                    + slug must not clash with a service or material
 *   LocationService  city passes + service published + coverageConfirmed + ≥ 80 words
 *   LocationMaterial same rules against the material
 *
 * To add an area: add an entry to src/data/areas/mumbai-localities.ts (copy an
 * existing one). To add a new city: create src/data/areas/<city>-*.ts files and
 * add them below.
 *
 * Write local content from real knowledge of the area — never generic filler,
 * and never claims about past jobs or clients.
 */

export const cities: City[] = [mumbai, thane, naviMumbai, bhiwandi];

export const localities: Locality[] = [...mumbaiCoreLocalities, ...mumbaiLocalities, ...mumbaiExpansionLocalities, ...mmrLocalities];

export const locationServices: LocationService[] = [...mumbaiServices];

export const locationMaterials: LocationMaterial[] = [...mumbaiMaterials];

/**
 * Neighbourhood × service/material pages, added in batches of 7 areas.
 * Batch 1 (Dec 2026): the core, Lower Parel to Khar Road.
 */
export const localityTopics: LocalityTopic[] = [...mumbaiCoreTopics];
