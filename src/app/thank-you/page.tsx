import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/shared/Container";
import { FormSuccess } from "@/components/forms/FormSuccess";

export const metadata: Metadata = buildMetadata({
  title: "Thank you",
  description: "Your enquiry is ready to send on WhatsApp.",
  path: "/thank-you",
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-3xl">
        <FormSuccess />
      </Container>
    </section>
  );
}
