import { getMaterial, getService, serviceHref, servicesByGroup } from "@/lib/catalog";
import { getPublishedCities, pseoPaths } from "@/lib/pseo";
import { getPublishedRates } from "@/lib/rates";
import { NETWORK_PATH, isNetworkPublished } from "@/lib/partners";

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

/** Compact footer: only the most important pages, to keep mobile pages light. */
export function footerNav(): { heading: string; links: NavLink[] }[] {
  const serviceLinks = [
    { slug: "property-clearance", label: "Property clearance" },
    { slug: "office-scrap-clearance", label: "Office clearance" },
    { slug: "warehouse-clearance", label: "Warehouse clearance" },
    { slug: "home-scrap-pickup", label: "Home scrap pickup" },
  ]
    .filter(({ slug }) => Boolean(getService(slug)))
    .map(({ slug, label }) => ({ label, href: serviceHref(getService(slug)!) }));

  const materials = [
    { slug: "copper-scrap", label: "Copper" },
    { slug: "aluminium-scrap", label: "Aluminium" },
    { slug: "iron-scrap", label: "Iron & steel" },
    { slug: "paper-scrap", label: "Paper & cardboard" },
    { slug: "ac-appliance-scrap", label: "AC & appliances" },
  ].flatMap(({ slug, label }) => {
    const material = getMaterial(slug);
    return material ? [{ label, href: `/materials/${material.slug}` }] : [];
  });

  const areaSlugs = ["mumbai", "thane", "navi-mumbai", "bhiwandi"];
  const areaLinks = getPublishedCities()
    .filter((c) => areaSlugs.includes(c.slug))
    .sort((a, b) => areaSlugs.indexOf(a.slug) - areaSlugs.indexOf(b.slug))
    .map((c) => ({ label: c.name, href: pseoPaths.city(c.slug) }));

  return [
    {
      heading: "Services",
      links: [{ label: "All services", href: "/services" }, ...serviceLinks, { label: "Windows", href: "/windows" }],
    },
    {
      heading: "Materials",
      links: [{ label: "All materials", href: "/materials" }, ...materials],
    },
    {
      heading: "Service areas",
      links: areaLinks,
    },
    {
      heading: "Company",
      links: [
        { label: "About", href: "/about" },
        ...(getPublishedRates() ? [{ label: "Scrap rates", href: "/scrap-rates" }] : []),
        { label: "FAQ", href: "/faq" },
        { label: "Blog", href: "/blog" },
        { label: "Partners", href: "/partners" },
        ...(isNetworkPublished() ? [{ label: "Our network", href: NETWORK_PATH }] : []),
        { label: "Contact", href: "/contact" },
      ],
    },
  ];
}
