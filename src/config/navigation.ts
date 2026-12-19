import { getPublishedMaterials, serviceHref, servicesByGroup } from "@/lib/catalog";
import { featuredLocalities, getPublishedCities, pseoPaths } from "@/lib/pseo";
import { getPublishedRates } from "@/lib/rates";

export type NavLink = { label: string; href: string };

export const primaryNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Materials We Buy", href: "/materials" },
  ...(getPublishedRates() ? [{ label: "Rates", href: "/scrap-rates" }] : []),
  { label: "Windows", href: "/windows" },
  { label: "Bulk Scrap", href: "/bulk-scrap" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

/** Services menu, grouped. Derived from the catalogue so unpublished items disappear. */
export function servicesMenu(): { heading: string; links: NavLink[] }[] {
  return [
    {
      heading: "Scrap buying",
      links: servicesByGroup("buying").map((s) => ({ label: s.name, href: serviceHref(s) })),
    },
    {
      heading: "Clearance",
      links: servicesByGroup("clearance").map((s) => ({ label: s.name, href: serviceHref(s) })),
    },
    {
      heading: "Dismantling",
      links: [
        ...servicesByGroup("dismantling").map((s) => ({ label: s.name, href: serviceHref(s) })),
        { label: "New & used windows", href: "/windows" },
        { label: "All dismantling services", href: "/dismantling" },
      ],
    },
  ];
}

/** Core service areas, linked from every page footer. */
function areaNav(): { heading: string; links: NavLink[] }[] {
  const cities = getPublishedCities();
  // Cities with a featured core get their own column; the rest share one.
  const withCore = cities.filter((c) => featuredLocalities(c.slug).length > 0);
  const others = cities.filter((c) => featuredLocalities(c.slug).length === 0);
  return [
    ...withCore.map((c) => ({
      heading: `${c.name} areas`,
      links: [
        ...featuredLocalities(c.slug).map((l) => ({ label: `Scrap dealer in ${l.name}`, href: pseoPaths.locality(c.slug, l.slug) })),
        { label: `All ${c.name} areas`, href: pseoPaths.city(c.slug) },
      ],
    })),
    ...(others.length
      ? [{ heading: "Beyond Mumbai", links: others.map((c) => ({ label: `Scrap dealer in ${c.name}`, href: pseoPaths.city(c.slug) })) }]
      : []),
  ];
}

export function footerNav(): { heading: string; links: NavLink[] }[] {
  return [
    ...servicesMenu(),
    ...areaNav(),
    {
      heading: "Materials",
      links: getPublishedMaterials().map((m) => ({ label: m.name, href: `/materials/${m.slug}` })),
    },
    {
      heading: "Company",
      links: [
        { label: "About", href: "/about" },
        { label: "New & used windows", href: "/windows" },
        { label: "Bulk scrap enquiry", href: "/bulk-scrap" },
        { label: "Contractors & societies", href: "/partners" },
        ...(getPublishedRates() ? [{ label: "Scrap rates today", href: "/scrap-rates" }] : []),
        { label: "Property clearance", href: "/services/property-clearance" },
        { label: "Service areas", href: "/service-areas" },
        { label: "FAQ", href: "/faq" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ];
}
