"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { siteConfig } from "@/config/site";
import { LAST_ENQUIRY_KEY, type LastEnquiry } from "@/lib/leads/channel";
import { whatsappIntro, whatsappUrl } from "@/lib/leads/message";
import { ButtonLink } from "@/components/shared/Button";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";

const subscribe = () => () => {};

function readLast(): string | null {
  try {
    return window.sessionStorage.getItem(LAST_ENQUIRY_KEY);
  } catch {
    return null;
  }
}

function parse(raw: string | null): LastEnquiry | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as LastEnquiry;
    return v && typeof v.reference === "string" ? v : null;
  } catch {
    return null;
  }
}

/**
 * Shown after a form hands off to WhatsApp. It never claims the message was
 * delivered: the visitor still has to press send in WhatsApp.
 */
export function FormSuccess() {
  // Server snapshot is null; the browser reads sessionStorage after hydration.
  const raw = useSyncExternalStore(subscribe, readLast, () => null);
  const last = parse(raw);
  const url = last?.url || whatsappUrl(whatsappIntro());

  return (
    <div>
      <h1 className="text-[2rem] font-extrabold leading-tight text-ink sm:text-5xl">
        {last ? "Your enquiry is ready in WhatsApp" : "Thank you"}
      </h1>
      {last ? (
        <>
          <p className="mt-5 text-lg leading-relaxed text-ink-soft">
            WhatsApp should have opened with your enquiry filled in.{" "}
            <strong>In WhatsApp, tap the paperclip to attach your photos, then press Send.</strong> Photos are not uploaded on
            this website.
          </p>
          <p className="mt-6 border-l-4 border-signal bg-signal/10 px-4 py-3 text-ink">
            Your reference: <strong className="font-display tracking-wide">{last.reference}</strong>
          </p>
          <p className="mt-6 text-ink-soft">Did WhatsApp not open, or did you close it before sending?</p>
        </>
      ) : (
        <p className="mt-5 text-lg leading-relaxed text-ink-soft">
          If you have prepared an enquiry, make sure you pressed send in WhatsApp. You can also message or call us directly.
        </p>
      )}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={url} variant="primary" size="lg" external placement="thank-you">
          <WhatsAppIcon />
          {last ? "Open WhatsApp again" : "Message us on WhatsApp"}
        </ButtonLink>
        <ButtonLink href={`tel:${siteConfig.contact.phone}`} variant="outline" size="lg" placement="thank-you">
          Call {siteConfig.contact.phoneDisplay}
        </ButtonLink>
      </div>
      <p className="mt-10 text-ink-soft">
        While you wait, you can read our <Link href="/blog" className="font-semibold text-accent-strong underline">guides</Link> or go
        back to the <Link href="/" className="font-semibold text-accent-strong underline">homepage</Link>.
      </p>
    </div>
  );
}
