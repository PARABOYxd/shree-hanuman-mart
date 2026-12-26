import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { CLARITY_ID, GA_ID } from "@/lib/analytics";
import { SHEET_URL } from "@/lib/tracking";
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
      {SHEET_URL ? (
        <p>
          When you submit a form, your browser checks the details, saves a copy of what you entered (name, mobile number, area, what you want
          to sell or clear, quantity and details, plus the page and how you reached the site) to our private enquiry log in
          Google Sheets, and opens WhatsApp with a message containing them. The copy lets us follow up even if the WhatsApp
          message is not sent. Only {name} can see this log.
        </p>
      ) : (
        <p>
          The enquiry forms on this website do not send your details to a server and do not store them in a database. When you
          submit a form, your browser checks the details and opens WhatsApp with a message containing them. The enquiry
          reaches us only if you choose to send that message in WhatsApp.
        </p>
      )}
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
      {SHEET_URL && (
        <p>
          When you tap a Call, WhatsApp or Get-a-quote button, we record the button, the page, the type of device and how you
          reached the site (for example Google search or a QR code) in our private log. This record contains no name, phone
          number or other personal details and uses no cookies.
        </p>
      )}
      {GA_ID && (
        <p>
          We use Google Analytics to count page views and taps on Call and WhatsApp buttons. Until you accept cookies in the
          banner it runs in a cookieless mode that stores nothing on your device; if you accept, it also uses cookies to
          recognise repeat visits. We do not send your name, phone number or enquiry contents to it, and advertising features are
          switched off.
        </p>
      )}
      {CLARITY_ID && (
        <p>
          With your consent, we use Microsoft Clarity to understand how visitors use the website — where people tap and scroll,
          and where they leave. It uses cookies and may record anonymised interactions with the page; text typed into forms is
          masked.
        </p>
      )}
      {(GA_ID || CLARITY_ID) && (
        <p>You can decline in the cookie banner, and change your choice by clearing this site&apos;s data in your browser.</p>
      )}
      {!GA_ID && !CLARITY_ID && !SHEET_URL && <p>This website does not currently use analytics or advertising cookies.</p>}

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
