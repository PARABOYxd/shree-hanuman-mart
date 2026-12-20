"use client";

import Script from "next/script";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CLARITY_ID, CONSENT_KEY, GA_ID, getConsent, track, type ConsentValue } from "@/lib/analytics";

type LogAction = "call" | "whatsapp" | "quote";
type PendingClick = { action: LogAction; placement: string };

function ensureGtagStub() {
  if (!GA_ID || typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = (...args: unknown[]) => {
      window.dataLayer!.push(args);
    };
  }
}

/**
 * Site-wide consent banner and click tracking, kept in one small island:
 *  - asks for analytics consent and only then loads GA4 and Microsoft Clarity
 *    (no banner at all when neither is configured)
 *  - remembers how the visitor arrived (UTM tags, referrer: Google, ChatGPT, QR…)
 *  - logs Call / WhatsApp / Get-a-quote clicks to the owner's Google Sheet
 *    (no personal data, no cookies) and to GA4 when consented
 * The consent banner stays immediate. Tracking code loads on first interaction
 * or browser idle time, so it stays out of the initial page load.
 */
export function SiteClient() {
  const [consent, setConsent] = useState<ConsentValue | null | "unknown">("unknown");

  useEffect(() => {
    let cancelled = false;
    let started = false;
    let logClick: ((action: LogAction, placement: string) => void) | null = null;
    const pending: PendingClick[] = [];

    const startTracking = () => {
      if (started || cancelled) return;
      started = true;
      Promise.all([import("@/lib/tracking"), import("@/lib/utm")])
        .then(([tracking, utm]) => {
          if (cancelled) return;
          utm.captureUtm();
          tracking.captureSource();
          logClick = tracking.logClick;
          for (const click of pending.splice(0)) logClick(click.action, click.placement);
        })
        .catch(() => {
          /* tracking is optional; never affect the page */
        });
    };

    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const placement = a.getAttribute("data-placement") ?? "inline";
      const page = window.location.pathname;
      let action: LogAction | null = null;
      if (href.startsWith("tel:")) {
        track("click_call", { placement, page });
        track("phone_click", { placement, page });
        action = "call";
      } else if (href.startsWith("https://wa.me/")) {
        track("click_whatsapp", { placement, page });
        track("whatsapp_click", { placement, page });
        action = "whatsapp";
      } else if (href.endsWith("#quote")) {
        action = "quote";
      }
      if (!action) return;
      if (logClick) logClick(action, placement);
      else pending.push({ action, placement });
    };

    document.addEventListener("click", onClick, { capture: true });

    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    const idleHandle =
      typeof idleWindow.requestIdleCallback === "function"
        ? idleWindow.requestIdleCallback(startTracking, { timeout: 2500 })
        : undefined;
    const timeoutHandle = idleHandle === undefined ? window.setTimeout(startTracking, 1500) : undefined;
    window.addEventListener("pointerdown", startTracking, { once: true, passive: true });
    window.addEventListener("keydown", startTracking, { once: true });

    // Reading localStorage must happen after hydration.
    const stored = getConsent();
    if (stored === "granted") ensureGtagStub();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(stored);

    return () => {
      cancelled = true;
      document.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("pointerdown", startTracking);
      window.removeEventListener("keydown", startTracking);
      if (idleHandle !== undefined) idleWindow.cancelIdleCallback?.(idleHandle);
      if (timeoutHandle !== undefined) window.clearTimeout(timeoutHandle);
    };
  }, []);

  if (!GA_ID && !CLARITY_ID) return null;

  const decide = (value: ConsentValue) => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      /* storage unavailable: decision applies to this page view only */
    }
    if (value === "granted") ensureGtagStub();
    setConsent(value);
  };

  return (
    <>
      {consent === "granted" && GA_ID && (
        <>
          <Script id="ga4-init" strategy="lazyOnload">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
        </>
      )}
      {consent === "granted" && CLARITY_ID && (
        <Script id="clarity-init" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
        </Script>
      )}
      {consent === null && (
        <div
          role="region"
          aria-label="Cookie preferences"
          className="fixed inset-x-3 bottom-[4.5rem] z-50 border border-rule bg-white p-5 text-sm text-ink-soft shadow-[0_18px_40px_-20px_rgba(15,38,29,0.5)] sm:left-auto sm:right-5 sm:max-w-md lg:bottom-5"
        >
          <p>
            We use analytics cookies to understand which pages help visitors and how the site is used. No personal details
            from your enquiries are sent to analytics. See our{" "}
            <Link href="/privacy-policy" className="font-semibold text-accent-strong underline">
              privacy policy
            </Link>
            .
          </p>
          <div className="mt-4 flex gap-3">
            <button type="button" onClick={() => decide("granted")} className="min-h-11 rounded-sm bg-forest px-4 font-semibold text-paper">
              Accept analytics
            </button>
            <button type="button" onClick={() => decide("denied")} className="min-h-11 rounded-sm border border-ink/25 px-4 font-semibold text-ink">
              Decline
            </button>
          </div>
        </div>
      )}
    </>
  );
}
