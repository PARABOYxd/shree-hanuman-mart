import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo/metadata";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = buildMetadata({
  title: "Terms and Conditions",
  description: `Terms for using the ${siteConfig.name} website and requesting scrap and clearance quotations.`,
  path: "/terms-and-conditions",
});

// TODO(owner): have these terms reviewed by a legal adviser before launch.
export default function TermsPage() {
  const { name } = siteConfig;
  return (
    <LegalPage title="Terms and conditions" path="/terms-and-conditions">
      <p>
        These terms apply to your use of this website. By using it, you agree to them. The terms of any purchase, collection or
        clearance are set out separately in the quotation we agree with you.
      </p>

      <h2>Information on this website</h2>
      <p>
        The content on this website is general information about the services {name} offers. It is not an offer to buy any
        particular material at any particular price. Availability of services can vary by location and by the nature of the
        material.
      </p>

      <h2>Enquiries and quotations</h2>
      <ul>
        <li>Submitting an enquiry does not create a contract. A transaction is agreed only when both parties accept a quotation.</li>
        <li>Quotations are based on the information and photos you provide. If the material, quantity or site conditions differ, the quotation may be revised.</li>
        <li>Scrap values follow commodity markets, so quotations are valid for a limited period stated in the quotation.</li>
        <li>You confirm that you own, or are authorised to sell or dispose of, the material and contents you offer.</li>
      </ul>

      <h2>Regulated and hazardous items</h2>
      <p>
        Certain items, including e-waste, hazardous waste, containers that held hazardous substances and oil-filled equipment,
        are subject to specific legal requirements. You must declare such items in your enquiry. We may decline to handle them or
        direct them to an appropriate channel.
      </p>

      <h2>Site safety</h2>
      <p>
        Electrical, gas, water and other utility disconnections must be carried out by your own authorised personnel before
        removal. You are responsible for removing or wiping any data on computers and devices before handover.
      </p>

      <h2>Links to other services</h2>
      <p>
        This website links to WhatsApp and may link to other third-party services. Their own terms and policies apply when you
        use them.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        We take care to keep this website accurate, but we do not guarantee that it is complete or always available. To the extent
        permitted by law, we are not liable for any loss arising from reliance on the general information on this website.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms from time to time. The date at the top of this page shows when they were last changed.</p>
    </LegalPage>
  );
}
