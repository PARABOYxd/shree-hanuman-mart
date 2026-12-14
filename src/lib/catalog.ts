import { services } from "@/data/services";
import { materials } from "@/data/materials";
import type { Material, Service } from "@/types/catalog";

/** Link target for a service: its canonical page when it has one. */
export const serviceHref = (s: Service) => s.canonicalPath ?? `/services/${s.slug}`;

export function getPublishedServices(): Service[] {
  return services.filter((s) => s.published);
}

export function getPublishedMaterials(): Material[] {
  return materials.filter((m) => m.published);
}

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug && s.published);
}

export function getMaterial(slug: string): Material | undefined {
  return materials.find((m) => m.slug === slug && m.published);
}

/** Resolve slugs to published services, silently dropping unpublished ones. */
export function resolveServices(slugs: string[]): Service[] {
  return slugs.map(getService).filter((s): s is Service => Boolean(s));
}

export function resolveMaterials(slugs: string[]): Material[] {
  return slugs.map(getMaterial).filter((m): m is Material => Boolean(m));
}

export function servicesByGroup(group: Service["group"]): Service[] {
  return getPublishedServices().filter((s) => s.group === group);
}
