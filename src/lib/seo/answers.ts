import { siteConfig } from "@/config/site";
import type { Material, Service } from "@/types/catalog";
import type { City, Locality } from "@/types/location";
import type { ResolvedTopic } from "@/lib/pseo";

/**
 * Answer-first copy for QuickAnswer blocks. Each answer is self-contained
 * (makes sense when quoted alone), names the business, the place and the
 * contact, and stays around 40–70 words — the length AI answers extract.
 * Only facts from the central config are used.
 */

const shopLine = () => {
  const { foundedYear, address } = siteConfig;
  if (!address) return "";
  return `Our shop has been on Mogal Lane, Mahim (West)${foundedYear ? ` since ${foundedYear}` : ""}.`;
};

const contactLine = () => `Call or WhatsApp ${siteConfig.contact.phoneDisplay} with photos for a quote; pickup is free on order.`;

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export function localityAnswer(city: City, l: Locality) {
  const places = l.sides.flatMap((s) => s.places).filter((p) => !/our shop/i.test(p)).slice(0, 3);
  const home = siteConfig.address?.streetAddress.toLowerCase().includes(l.name.toLowerCase());
  return {
    question: `Looking for a scrap dealer (bhangarwala / raddiwala) in ${l.name}?`,
    answer: [
      `${siteConfig.name} buys scrap and clears premises across ${l.name}, ${city.name}${places.length ? ` — including ${places.join(", ")}` : ""}.`,
      "Raddi, iron, copper, plastic, old furniture and machines are bought in bulk from homes, offices, shops and godowns.",
      home ? `Our shop is right here in ${l.name}, on Mogal Lane${siteConfig.foundedYear ? `, since ${siteConfig.foundedYear}` : ""}.` : shopLine(),
      contactLine(),
    ]
      .filter(Boolean)
      .join(" "),
  };
}

export function cityAnswer(city: City) {
  return {
    question: `Looking for a scrap dealer (bhangarwala / raddiwala) in ${city.name}?`,
    answer: [
      `${siteConfig.name} buys raddi, metal, plastic, old furniture, machines and electrical scrap in bulk across ${city.name}, clears homes, offices, shops, godowns and factories, and dismantles hotel, office, flat and bungalow interiors.`,
      "Our core area is Lower Parel to Khar Road on the Western Line.",
      shopLine(),
      contactLine(),
    ]
      .filter(Boolean)
      .join(" "),
  };
}

export function serviceAnswer(service: Service, city?: City) {
  const where = city?.name ?? siteConfig.primaryCity ?? "your area";
  return {
    question: `Who does ${service.name.toLowerCase()} in ${where}?`,
    answer: [
      `${siteConfig.name} handles ${service.name.toLowerCase()} across ${where}: ${lowerFirst(service.summary)}`,
      shopLine(),
      contactLine(),
    ]
      .filter(Boolean)
      .join(" "),
  };
}

export function materialAnswer(material: Material, city?: City) {
  const where = city?.name ?? siteConfig.primaryCity ?? "your area";
  const examples = material.examples.slice(0, 3).map(lowerFirst).join("; ");
  return {
    question: `Who buys ${material.name.toLowerCase()} in ${where}, and at what rate?`,
    answer: [
      `${siteConfig.name} buys ${material.name.toLowerCase()} in bulk across ${where} — for example ${examples}.`,
      "The rate depends on grade, condition, quantity and the day's market price, so every lot is quoted individually.",
      shopLine(),
      contactLine(),
    ]
      .filter(Boolean)
      .join(" "),
  };
}

/** "Who buys X in Dadar?" / "Who does shop clearance in Dadar?" */
export function localityTopicAnswer(city: City, l: Locality, topic: ResolvedTopic) {
  const name = topic.item.name.toLowerCase();
  const home = siteConfig.address?.streetAddress.toLowerCase().includes(l.name.toLowerCase());
  const question = topic.kind === "service" ? `Who does ${name} in ${l.name}?` : `Who buys ${name} in ${l.name}?`;
  const lead =
    topic.kind === "service"
      ? `${siteConfig.name} handles ${name} across ${l.name}, ${city.name}: ${lowerFirst(topic.item.summary)}`
      : `${siteConfig.name} buys ${name} across ${l.name}, ${city.name}: ${lowerFirst(topic.item.summary)}`;
  return {
    question,
    answer: [
      lead,
      home ? `Our shop is right here in ${l.name}, on Mogal Lane${siteConfig.foundedYear ? `, since ${siteConfig.foundedYear}` : ""}.` : shopLine(),
      contactLine(),
    ]
      .filter(Boolean)
      .join(" "),
  };
}
