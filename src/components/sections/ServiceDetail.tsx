import type { Faq, Service } from "@/types/catalog";
import type { Crumb } from "@/lib/seo/schema";
import { serviceSchema } from "@/lib/seo/schema";
import { resolveMaterials, resolveServices } from "@/lib/catalog";
import type { City } from "@/types/location";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/shared/Container";
import { PageHero } from "./PageHero";
import { QuickAnswer } from "./QuickAnswer";
import { serviceAnswer } from "@/lib/seo/answers";
import { TwoLists } from "./TwoLists";
import { ProcessSection } from "./ProcessSection";
import { EnquirySection } from "./EnquirySection";
import { FAQSection } from "./FAQSection";
import { RelatedLinks } from "./RelatedLinks";
import { CTASection } from "./CTASection";

/**
 * Full service page. Used by /services/[slug] and, with local overrides, by
 * programmatic city pages (/service-areas/[city]/[service]).
 */
export function ServiceDetail({
  service,
  path,
  crumbs,
  title,
  intro,
  localDetails,
  extraFaqs = [],
  city,
}: {
  service: Service;
  path: string;
  crumbs: Crumb[];
  title?: string;
  intro?: string[];
  localDetails?: { heading: string; paragraphs: string[] };
  extraFaqs?: Faq[];
  city?: City;
}) {
  const context = city ? `${service.name}, ${city.name}` : service.name;
  return (
    <>
      <JsonLd data={serviceSchema(service, path, city ? [city] : undefined)} />
      <PageHero
        title={title ?? service.h1}
        intro={intro ?? service.intro}
        crumbs={crumbs}
        image={service.image}
        topic={context.toLowerCase()}
        quoteLabel={service.form === "bulk" ? "Get a quotation" : "Get a clearance quote"}
      />
      <QuickAnswer {...serviceAnswer(service, city)} />
      {localDetails && (
        <section className="border-b border-rule py-14 sm:py-18">
          <Container className="max-w-4xl">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">{localDetails.heading}</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-soft">
              {localDetails.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </Container>
        </section>
      )}
      {/* City pages skip the generic audience list; the full service page carries it. */}
      <TwoLists
        left={city ? { title: `Where in ${city.name} we work`, items: city.coveredAreas } : { title: "Who this is for", items: service.audience }}
        right={{ title: "What we take", items: service.accepts }}
      />
      <ProcessSection steps={service.steps} title={`How ${service.name.toLowerCase()} works`} tone="light" />
      <EnquirySection form={service.form} context={context} defaults={service.formDefaults} />
      <FAQSection faqs={city ? extraFaqs : [...extraFaqs, ...service.faqs]} title={`${service.name}: common questions`} />
      <RelatedLinks services={resolveServices(service.relatedServices)} materials={resolveMaterials(service.relatedMaterials)} />
      <CTASection
        title={`Ready to discuss ${service.name.toLowerCase()}?`}
        quoteHref="#quote"
        quoteLabel="Fill in the quotation form"
        topic={context.toLowerCase()}
      />
    </>
  );
}
