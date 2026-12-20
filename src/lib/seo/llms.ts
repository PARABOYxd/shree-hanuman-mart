import { absoluteUrl, addressLine, hoursLines, siteConfig, yearsInBusiness } from "@/config/site";
import { getPublishedMaterials, getPublishedServices, serviceHref } from "@/lib/catalog";
import { getPublishedPosts } from "@/lib/blog";
import { langPages } from "@/data/lang-pages";
import { langPath } from "@/lib/lang";
import { featuredLocalities, getPublishedCities, localitiesInCity, pseoPaths } from "@/lib/pseo";

/** One-paragraph answer AI systems can quote about the business. */
export function businessSummary(): string {
  const { name, shopName, foundedYear, contact } = siteConfig;
  const since = foundedYear ? ` since ${foundedYear}` : "";
  const shop = shopName ? ` (shop: ${shopName})` : "";
  const where = siteConfig.address ? ` in Mahim (West), Mumbai` : " in Mumbai";
  return `${name}${shop} is a scrap dealer${where}${since}. It buys raddi, iron and steel, copper, brass, aluminium, plastic, old ACs and appliances, batteries, computers, furniture, machines and electrical scrap, clears homes, offices, shops, godowns and factories across Mumbai, and dismantles hotel, office, flat and bungalow interiors with its own labour (no civil work). Pickup from home or workplace is free on order. Enquiries on WhatsApp or phone: ${contact.phoneDisplay}.`;
}

/**
 * llms.txt (https://llmstxt.org): a plain-markdown overview of the site for
 * AI assistants and answer engines. Built from the same data as the pages.
 */
export function buildLlmsTxt(): string {
  const { name, shopName, foundedYear, contact, address } = siteConfig;
  const link = (title: string, path: string, note?: string) => `- [${title}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`;
  const lines: string[] = [];

  lines.push(`# ${name}`, "", `> ${businessSummary()}`, "");

  lines.push("## Key facts", "");
  lines.push(`- Business name: ${name}`);
  if (shopName) lines.push(`- Shop name on the board: ${shopName}`);
  if (foundedYear) lines.push(`- Established: ${foundedYear} (${yearsInBusiness()}+ years)`);
  if (address) lines.push(`- Address: ${addressLine()}, ${address.region}, India`);
  if (hoursLines().length) lines.push(`- Opening hours: ${hoursLines().join("; ")}`);
  lines.push(`- Phone / WhatsApp: ${contact.phoneDisplay}`);
  for (const p of contact.altPhones) lines.push(`- Alternate phone (only if the main number is busy or not reachable): ${p.display}`);
  if (contact.email) lines.push(`- Email: ${contact.email}`);
  if (siteConfig.coverageSummary) lines.push(`- Service area: ${siteConfig.coverageSummary}`);
  for (const p of siteConfig.pickupPromises) lines.push(`- ${p}`);
  lines.push("- Prices: quoted per lot from photos and details; scrap rates follow the market and change often");
  lines.push("- How to enquire: fill a short form on the website (opens WhatsApp) or call/WhatsApp directly");
  lines.push("- Languages: English, Hindi, Marathi");
  lines.push("- Dismantling: hotels, restaurants, offices, flats, villas and bungalows, done by our own labour. We take apart and remove furniture, ACs, kitchens, false ceilings, partitions, wiring, fittings, grills and all the junk; we do not do civil work (no wall breaking or debris removal)");
  lines.push("- Old & new windows: our team removes old aluminium windows and MS safety / box grills, buys them as scrap, and supplies both brand-new 2-track / 3-track Domal section windows with mosquito net shutters and checked second-hand aluminium windows");
  lines.push("- Invisible grills: our own installation team fits invisible grills for balconies, windows and open areas across Mumbai — site measurement, written quote, top and bottom track fitting, stainless steel wire tensioning and a safety check before handover");
  lines.push("- Dismantling settlement, agreed before work starts: we pay for the scrap, or charge only for labour, or adjust one against the other");
  lines.push("");

  lines.push("## Get a quote", "");
  lines.push(link("Sell scrap (bulk scrap enquiry)", "/bulk-scrap#quote"));
  lines.push(link("Clear a room, flat, office, shop, godown or factory", "/services/property-clearance#quote"));
  lines.push(link("Dismantle a hotel, office, flat or bungalow interior, or remove old windows", "/dismantling"));
  lines.push(link("Buy new Domal or second-hand aluminium windows, or exchange old windows & box grills", "/windows"));
  lines.push(link("Book invisible grill installation in Mumbai", "/windows#invisible-grill"));
  lines.push(link("Contact, address and map", "/contact"));
  lines.push("");

  lines.push("## Services", "");
  for (const s of getPublishedServices()) lines.push(link(s.name, serviceHref(s), s.summary));
  lines.push("");

  lines.push("## Materials bought", "");
  for (const m of getPublishedMaterials()) lines.push(link(m.name, `/materials/${m.slug}`, m.summary));
  lines.push("");

  for (const c of getPublishedCities()) {
    lines.push(`## Areas served in ${c.name}`, "");
    lines.push(link(`Scrap dealer in ${c.name}`, pseoPaths.city(c.slug), c.description));
    const core = featuredLocalities(c.slug);
    if (core.length) {
      lines.push("", `Core area (${core[0].name} to ${core[core.length - 1].name}):`);
      for (const l of core) lines.push(link(`Scrap dealer in ${l.name}`, pseoPaths.locality(c.slug, l.slug)));
    }
    const others = localitiesInCity(c.slug).filter((l) => !l.featured);
    if (others.length) {
      lines.push("", `Also across ${c.name}:`);
      for (const l of others) lines.push(link(`Scrap dealer in ${l.name}`, pseoPaths.locality(c.slug, l.slug)));
    }
    lines.push("");
  }

  lines.push("## Hindi and Marathi pages", "");
  for (const p of langPages) lines.push(link(p.title, langPath(p)));
  lines.push("");

  lines.push("## Guides", "");
  for (const p of getPublishedPosts()) lines.push(link(p.title, `/blog/${p.slug}`, p.excerpt));
  lines.push("");

  lines.push("## Optional", "");
  lines.push(link("Frequently asked questions", "/faq"));
  lines.push(link("About the shop", "/about"));
  lines.push(link("Sitemap", "/sitemap.xml"));
  lines.push("");

  return lines.join("\n");
}
