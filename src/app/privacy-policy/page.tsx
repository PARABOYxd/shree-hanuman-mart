import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { GA_ID } from "@/lib/analytics";
import { buildMetadata } from "@/lib/seo/metadata";
import { LegalPage } from "@/components/sections/LegalPage";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} handles the information you share through this website and over WhatsApp.`,
  path: "/privacy-policy",
});

// TODO(owner): have this policy reviewed by a legal adviser before launch.
export default function PrivacyPolicyPage() {
  const { name, contact } = siteConfig;
  return (
    <LegalPage title="Privacy policy" path="/privacy-policy">
      <p>
        This policy explains what information {name} receives when you use this website, how it is used and the choices you
        have. We aim to handle personal data in line with applicable Indian law, including the Digital Personal Data Protection
        Act, 2023.
      </p>

      <h2>What this website does with your enquiry</h2>
      <p>
        The enquiry forms on this website do not send your details to a server and do not store them in a database. When you
        submit a form, your browser checks the details and opens WhatsApp with a message containing them. The enquiry reaches
        us only if you choose to send that message in WhatsApp.
      </p>
      <p>
        Once you send it, we receive the information you included — your name, area, what you want to sell or clear and any
        details or photos you add — along with your WhatsApp number, which WhatsApp shares with us when you message. WhatsApp&apos;s own terms and privacy policy
        apply to messages sent through it.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To respond to your enquiry, ask follow-up questions and prepare a quotation.</li>
        <li>To arrange collection or clearance if you accept a quotation.</li>
        <li>To keep records of transactions as required for our business and legal obligations.</li>
      </ul>
      <p>We do not sell your personal information, and we do not share it with third parties for their own marketing.</p>

      <h2>Information stored in your browser</h2>
      <p>To make the forms work smoothly, this website stores a small amount of information in your own browser:</p>
      <ul>
        <li>Marketing campaign parameters from the link you arrived on (for example utm_source), for the duration of your visit.</li>
        <li>A short-lived record of your last enquiry reference, so the same enquiry is not prepared twice by accident.</li>
        <li>Your cookie preference, if analytics is in use.</li>
      </ul>
      <p>This information stays on your device. You can clear it at any time through your browser settings.</p>

      <h2>Analytics</h2>
      {GA_ID ? (
        <p>
          With your consent, we use Google Analytics to understand how visitors use the website, such as which pages are viewed
          and whether call or WhatsApp buttons are clicked. We do not send your name, phone number, address or enquiry contents
          to analytics. You can decline analytics in the cookie banner, and change your choice by clearing this site&apos;s data
          in your browser.
        </p>
      ) : (
        <p>This website does not currently use analytics or advertising cookies.</p>
      )}

      <h2>How long we keep information</h2>
      <p>
        We keep enquiry conversations for as long as needed to respond to you and, where a transaction takes place, for as long
        as required for accounting and legal purposes.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us what personal information we hold about you, ask us to correct it, or ask us to delete it where we are not
        required to keep it. Contact us by phone at {contact.phoneDisplay}
        {contact.email ? ` or by email at ${contact.email}` : " or on WhatsApp"}.
      </p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The date at the top of this page shows when it was last changed.</p>
    </LegalPage>
  );
}
